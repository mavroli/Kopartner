
const json = (data, status = 200, extraHeaders = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders
    }
  });

const encoder = new TextEncoder();

const hex = b =>
  [...new Uint8Array(b)]
    .map(x => x.toString(16).padStart(2, "0"))
    .join("");

const digest = async value =>
  hex(await crypto.subtle.digest("SHA-256", encoder.encode(value)));

const randomToken = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return [...bytes].map(x => x.toString(16).padStart(2, "0")).join("");
};

async function passwordHash(password, salt) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: encoder.encode(salt),
      iterations: 310000,
      hash: "SHA-256"
    },
    key,
    256
  );

  return hex(bits);
}

function cookie(token, maxAge = 60 * 60 * 24 * 30) {
  return `kp_session=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
}

function getCookie(request) {
  const raw = request.headers.get("Cookie") || "";
  const item = raw.split(";")
    .map(x => x.trim())
    .find(x => x.startsWith("kp_session="));

  return item ? item.slice("kp_session=".length) : "";
}

async function currentUser(request, env) {
  const token = getCookie(request);
  if (!token) return null;

  return await env.DB.prepare(`
    SELECT
      u.id, u.username, u.email,
      p.display_name, p.bio, p.city, p.is_public
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    JOIN profiles p ON p.user_id = u.id
    WHERE s.token_hash = ? AND s.expires_at > ?
  `).bind(await digest(token), Date.now()).first();
}

async function createSession(userId, env) {
  const token = randomToken();

  await env.DB.prepare(`
    INSERT INTO sessions (token_hash, user_id, expires_at)
    VALUES (?, ?, ?)
  `).bind(
    await digest(token),
    userId,
    Date.now() + 30 * 24 * 60 * 60 * 1000
  ).run();

  return token;
}

const publicProfile = u => ({
  username: u.username,
  display_name: u.display_name,
  bio: u.bio,
  city: u.city
});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (!url.pathname.startsWith("/api/")) {
      return env.ASSETS.fetch(request);
    }

    if (!env.DB) {
      return json({ error: "D1 database binding DB is missing." }, 503);
    }

    try {
      if (url.pathname === "/api/auth/signup" && request.method === "POST") {
        const body = await request.json();

        const username = String(body.username || "").trim().toLowerCase();
        const email = String(body.email || "").trim().toLowerCase();
        const password = String(body.password || "");

        if (!/^[a-z0-9_]{3,24}$/.test(username)) {
          return json({ error: "Username must be 3–24 characters: letters, numbers or underscore." }, 400);
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return json({ error: "Enter a valid email address." }, 400);
        }

        if (password.length < 8 || password.length > 128) {
          return json({ error: "Password must be 8–128 characters." }, 400);
        }

        const existing = await env.DB.prepare(
          "SELECT id FROM users WHERE username = ? OR email = ?"
        ).bind(username, email).first();

        if (existing) {
          return json({ error: "That username or email is already registered." }, 409);
        }

        const id = crypto.randomUUID();
        const salt = randomToken().slice(0, 32);
        const hash = await passwordHash(password, salt);

        await env.DB.batch([
          env.DB.prepare(`
            INSERT INTO users
            (id, username, email, password_hash, password_salt, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
          `).bind(id, username, email, hash, salt, Date.now()),

          env.DB.prepare(`
            INSERT INTO profiles
            (user_id, display_name, bio, city, is_public)
            VALUES (?, ?, '', '', 1)
          `).bind(id, username)
        ]);

        const token = await createSession(id, env);

        return json(
          {
            user: { id, username, email },
            profile: {
              username,
              display_name: username,
              bio: "",
              city: "",
              is_public: 1
            }
          },
          200,
          { "Set-Cookie": cookie(token) }
        );
      }

      if (url.pathname === "/api/auth/login" && request.method === "POST") {
        const body = await request.json();

        const email = String(body.email || "").trim().toLowerCase();
        const password = String(body.password || "");

        const user = await env.DB.prepare(`
          SELECT id, username, email, password_hash, password_salt
          FROM users WHERE email = ?
        `).bind(email).first();

        if (!user || await passwordHash(password, user.password_salt) !== user.password_hash) {
          return json({ error: "Email or password is incorrect." }, 401);
        }

        const token = await createSession(user.id, env);

        const profile = await env.DB.prepare(`
          SELECT username, display_name, bio, city, is_public
          FROM profiles WHERE user_id = ?
        `).bind(user.id).first();

        return json(
          {
            user: { id: user.id, username: user.username, email: user.email },
            profile
          },
          200,
          { "Set-Cookie": cookie(token) }
        );
      }

      if (url.pathname === "/api/auth/logout" && request.method === "POST") {
        const token = getCookie(request);

        if (token) {
          await env.DB.prepare(
            "DELETE FROM sessions WHERE token_hash = ?"
          ).bind(await digest(token)).run();
        }

        return json(
          { ok: true },
          200,
          { "Set-Cookie": cookie("", 0) }
        );
      }

      if (url.pathname === "/api/auth/me" && request.method === "GET") {
        const user = await currentUser(request, env);

        if (!user) {
          return json({ user: null, profile: null });
        }

        return json({
          user: {
            id: user.id,
            username: user.username,
            email: user.email
          },
          profile: {
            username: user.username,
            display_name: user.display_name,
            bio: user.bio,
            city: user.city,
            is_public: user.is_public
          }
        });
      }

      if (url.pathname === "/api/profile" && request.method === "PUT") {
        const user = await currentUser(request, env);

        if (!user) {
          return json({ error: "Please log in again." }, 401);
        }

        const body = await request.json();

        const displayName = String(body.displayName || "").trim().slice(0, 60);
        const bio = String(body.bio || "").trim().slice(0, 500);
        const city = String(body.city || "").trim().slice(0, 80);

        await env.DB.prepare(`
          UPDATE profiles
          SET display_name = ?, bio = ?, city = ?, updated_at = ?
          WHERE user_id = ?
        `).bind(
          displayName || user.username,
          bio,
          city,
          Date.now(),
          user.id
        ).run();

        const profile = await env.DB.prepare(`
          SELECT username, display_name, bio, city, is_public
          FROM profiles WHERE user_id = ?
        `).bind(user.id).first();

        return json({ profile });
      }

      if (url.pathname.startsWith("/api/profile/") && request.method === "GET") {
        const username = decodeURIComponent(
          url.pathname.slice("/api/profile/".length)
        ).toLowerCase();

        const profile = await env.DB.prepare(`
          SELECT u.username, p.display_name, p.bio, p.city, p.is_public
          FROM users u
          JOIN profiles p ON p.user_id = u.id
          WHERE u.username = ?
        `).bind(username).first();

        if (!profile || !profile.is_public) {
          return json({ error: "Profile not found." }, 404);
        }

        return json({ profile: publicProfile(profile) });
      }

      return json({ error: "Not found." }, 404);

    } catch (error) {
      console.error("KoPartner API ERROR:", error?.stack || error);

      return json({
        error: error?.message || "Unknown server error. Check Worker logs."
      }, 500);
    }
  }
};
