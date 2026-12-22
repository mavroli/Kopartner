import { useMemo, useState } from "react";

const services = [
  ["🎬", "Movie Partner", "Make movie time more fun with a companion who enjoys the big screen too.", "Entertainment"],
  ["☕", "Coffee & Food Partner", "Share a coffee, discover a new café, or enjoy a meal together.", "Lifestyle"],
  ["🛍️", "Shopping Buddy", "Get company while shopping, browsing stores, or running everyday errands.", "Lifestyle"],
  ["✈️", "Travel Partner", "Find a companion for city breaks, sightseeing, and planned trips.", "Travel"],
  ["🎉", "Event Partner", "Attend celebrations, social gatherings, and special occasions with company.", "Events"],
  ["🌆", "City Tour Partner", "Explore local places, attractions, and neighbourhood favourites.", "Travel"],
  ["🎮", "Gaming Partner", "Find someone to play games and share friendly competition.", "Entertainment"],
  ["🎸", "Concert Partner", "Enjoy live music and performances with a fellow fan.", "Events"],
  ["🤝", "Hanging Out Partner", "Spend time together over conversation and casual activities.", "Lifestyle"],
  ["🏥", "Medical Support", "Arrange non-clinical assistance and company for appointments or hospital visits.", "Support"],
  ["👵", "Elder Care Support", "Explore everyday companionship and assistance for older adults.", "Support"],
  ["🏠", "Domestic Help", "Find support for suitable everyday household tasks.", "Support"],
  ["💼", "Professional Networking", "Meet for professional conversations, networking, and idea-sharing.", "Professional"],
  ["🧑", "In-Person Meeting", "Connect face-to-face for a planned conversation in a public setting.", "Lifestyle"]
];

const cities = ["Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai", "Pune", "Kolkata", "Noida", "Gurugram", "Jaipur", "Ahmedabad", "Lucknow"];
const faqs = [
  ["What is KoPartner?", "KoPartner is a partner discovery and booking platform. You can explore companions for activities, outings, events, travel and everyday support, then send a booking request based on the profile and service details available."],
  ["How do I find a companion?", "Browse the available services and cities, open partner profiles, review the information shown, and send a request through the official KoPartner booking flow."],
  ["Is KoPartner a dating platform?", "KoPartner is intended for professional companionship and activity-based connections. It is not a dating or escort service. Interactions should remain respectful, consensual and within the agreed service scope."],
  ["Can I become a KoPartner?", "Yes. People interested in offering companionship services can create a partner profile, select the services they offer, provide their availability and follow the platform's onboarding and membership terms."],
  ["How much can a KoPartner earn?", "The platform describes earning potential of up to ₹2,000 per hour. Actual earnings depend on service rates, availability, completed bookings, applicable platform fees and current terms. Earnings are not guaranteed."],
  ["Are bookings and payments handled on this website?", "This marketing website introduces the platform. For account access, profile discovery, booking management and payment, use the official KoPartner app or the booking links provided by KoPartner."]
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("Select a city");
  const [faq, setFaq] = useState(0);
  const [toast, setToast] = useState("");
  const categories = ["All", "Lifestyle", "Entertainment", "Travel", "Events", "Support", "Professional"];
  const filtered = useMemo(() => services.filter(s =>
    (filter === "All" || s[3] === filter) &&
    (s[1] + " " + s[2]).toLowerCase().includes(query.toLowerCase())
  ), [filter, query]);

  const appUrl = "https://play.google.com/store/apps/details?id=com.kopartner";
  const email = "mailto:help@kopartner.in";
  const showNotice = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3800);
  };

  return <div className="app">
    <div className="topline"><span className="pulse"></span> A better way to make plans, together <span className="topline-right">Discover · Connect · Book · Enjoy</span></div>
    <header className="header">
      <a className="logo" href="#home"><span className="logo-mark">K</span><span>KoPartner<small>REAL PEOPLE. SHARED EXPERIENCES.</small></span></a>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? "✕" : "☰"}</button>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        <a href="#services" onClick={() => setMenuOpen(false)}>Explore services</a>
        <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
        <a href="#partners" onClick={() => setMenuOpen(false)}>Earn with us</a>
        <a href="#faq" onClick={() => setMenuOpen(false)}>FAQs</a>
        <a className="nav-login" href={appUrl} target="_blank" rel="noreferrer">Open KoPartner <span>↗</span></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-bg-shape shape-a"></div><div className="hero-bg-shape shape-b"></div>
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="kicker"><i></i> YOUR PLANS, YOUR PEOPLE</div>
            <h1>Find the right<br/>partner for <em>your plans.</em></h1>
            <p>Discover companions for events, travel, activities, dinners and everyday social plans. A little company can make an experience even better.</p>
            <div className="hero-buttons"><a className="btn btn-dark" href="#services">Explore services <b>↗</b></a><a className="btn btn-outline" href={appUrl} target="_blank" rel="noreferrer">Get the app <b>↓</b></a></div>
            <div className="hero-metrics"><div><strong>1,000+</strong><small>Companions*</small></div><span></span><div><strong>25+</strong><small>Cities*</small></div><span></span><div><strong>4.8/5</strong><small>Average rating*</small></div></div>
            <small className="metric-note">*Platform figures displayed on KoPartner.rent; confirm current figures before publication.</small>
          </div>
          <div className="hero-visual">
            <div className="visual-circle circle-one"></div><div className="visual-circle circle-two"></div>
            <div className="visual-main"><div className="visual-top"><span className="mini-logo">K</span><span className="online">● MADE FOR CONNECTION</span></div><div className="visual-heading">Make room<br/>for <em>more life.</em></div><div className="visual-tags"><span>☕ Coffee dates</span><span>✈️ New places</span><span>🎟️ Events</span><span>🎬 Movie nights</span></div><div className="visual-footer"><span>Find your next experience</span><b>↗</b></div></div>
            <div className="float-note note-top"><span>✦</span> Shared interests</div><div className="float-note note-bottom"><span>✓</span> Your plans, your choice</div>
            <div className="visual-spark spark-one">✳</div><div className="visual-spark spark-two">✦</div>
          </div>
        </div>
        <div className="hero-bottom"><span>01 / MEET KOPARTNER</span><a href="#services">SCROLL TO EXPLORE ↓</a></div>
      </section>

      <section className="intro section" id="about">
        <div className="intro-left"><div className="kicker">CONNECTION, MADE SIMPLE</div><h2>More than a plan.<br/>It's who you <em>share it with.</em></h2></div>
        <div className="intro-right"><p>Whether you want to catch a movie, explore a new city, attend an event, or have company for an everyday task, KoPartner helps you discover people who are open to sharing the experience.</p><p className="subtle">Browse profiles, review service information and send a booking request through the platform.</p><a className="under-link" href="#how">See how KoPartner works <b>↗</b></a></div>
      </section>

      <section className="services section" id="services">
        <div className="section-head"><div><div className="kicker">FIND YOUR KIND OF COMPANY</div><h2>Choose an experience.<br/><em>Make it memorable.</em></h2></div><p>From everyday outings to special occasions, explore the services available on KoPartner.</p></div>
        <div className="service-tools"><div className="searchbox"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search a service..." aria-label="Search services"/></div><div className="filters">{categories.map(c=><button key={c} className={filter===c?"filter active":"filter"} onClick={()=>setFilter(c)}>{c}</button>)}</div></div>
        <div className="service-grid">{filtered.map((s,i)=><article className="service-card" key={s[1]}><div className="service-card-head"><span className="service-icon">{s[0]}</span><small>0{services.indexOf(s)+1}</small></div><div className="service-category">{s[3]}</div><h3>{s[1]}</h3><p>{s[2]}</p><a href={appUrl} target="_blank" rel="noreferrer">Explore on KoPartner <b>↗</b></a></article>)}</div>
        {filtered.length===0 && <div className="empty">No services match that search. Try another keyword or category.</div>}
        <div className="services-foot"><span>Explore all available options in the KoPartner app.</span><a href={appUrl} target="_blank" rel="noreferrer" className="btn btn-dark">Browse partners <b>↗</b></a></div>
      </section>

      <section className="how section" id="how">
        <div className="section-head centered"><div className="kicker">FOUR SIMPLE STEPS</div><h2>From discovery to <em>connection.</em></h2><p>Getting started is designed to be straightforward.</p></div>
        <div className="steps"><div className="step"><span className="step-no">01</span><div className="step-icon">⌕</div><h3>Discover</h3><p>Search companions by city, service and availability.</p></div><div className="step"><span className="step-no">02</span><div className="step-icon">◎</div><h3>Choose</h3><p>Explore profiles, service details and partner information.</p></div><div className="step"><span className="step-no">03</span><div className="step-icon">↗</div><h3>Request</h3><p>Select your plan and send a booking request.</p></div><div className="step"><span className="step-no">04</span><div className="step-icon">♡</div><h3>Connect</h3><p>Manage your booking and enjoy your shared experience.</p></div></div>
      </section>

      <section className="partner-band" id="partners"><div className="partner-pattern"></div><div className="partner-inner section"><div className="partner-copy"><div className="kicker kicker-light">TURN YOUR TIME INTO OPPORTUNITY</div><h2>Love connecting<br/>with people? <em>Partner with us.</em></h2><p>Create your KoPartner profile, choose the services you offer, set your rates and receive booking requests from users.</p><a href={appUrl} target="_blank" rel="noreferrer" className="btn btn-lime">Start your partner journey <b>↗</b></a></div><div className="earning-card"><div className="earning-label">EARNING POTENTIAL</div><div className="earning-amount">₹2,000<span>/ hour</span></div><p>Up to, depending on your services and completed bookings.</p><div className="earning-divider"></div><ul><li>✓ Choose the services you offer</li><li>✓ Set your eligible service rates</li><li>✓ Manage your profile and availability</li><li>✓ Receive and respond to requests</li></ul><small>Actual earnings are not guaranteed and depend on bookings, pricing, availability and applicable platform terms.</small></div></div></section>

      <section className="premium section">
        <div className="premium-intro"><div className="kicker">GROW YOUR PROFILE</div><h2>More visibility.<br/><em>More possibilities.</em></h2><p>Explore premium membership options designed for KoPartners who want to grow their presence on the platform.</p><a href={appUrl} target="_blank" rel="noreferrer" className="under-link">View membership in app <b>↗</b></a></div>
        <div className="premium-grid"><div className="premium-feature"><span>✧</span><h3>Featured profile</h3><p>Profile promotion opportunities to help you stand out.</p></div><div className="premium-feature"><span>⌕</span><h3>More visibility</h3><p>Additional ways for users to discover your profile.</p></div><div className="premium-feature"><span>✓</span><h3>Member badge</h3><p>Show your premium membership status on your profile.</p></div><div className="premium-feature"><span>↗</span><h3>Booking requests</h3><p>Access request features according to your selected plan.</p></div></div>
        <div className="premium-note">Membership features, fees, eligibility and any opportunity commitments are subject to the current plan details and terms shown during purchase. Review those terms before paying.</div>
      </section>

      <section className="cities section">
        <div className="section-head"><div><div className="kicker">FIND CONNECTIONS AROUND YOU</div><h2>Explore KoPartner<br/><em>by city.</em></h2></div><div className="city-select-wrap"><label htmlFor="city">Choose a city</label><select id="city" value={city} onChange={e=>setCity(e.target.value)}><option>Select a city</option>{cities.map(c=><option key={c}>{c}</option>)}</select><a href={appUrl} target="_blank" rel="noreferrer" className="btn btn-dark">Find partners <b>↗</b></a></div></div>
        <div className="city-grid">{cities.slice(0,8).map((c,i)=><a key={c} href={appUrl} target="_blank" rel="noreferrer" className="city-card"><span className="city-pin">⌖</span><span><strong>{c}</strong><small>Explore partners</small></span><b>↗</b></a>)}</div>
        {city!=="Select a city" && <p className="city-feedback">Selected: <strong>{city}</strong>. Continue in the KoPartner app to view current availability.</p>}
      </section>

      <section className="testimonial"><div className="section"><div className="testimonial-inner"><div><div className="kicker kicker-light">A PLATFORM BUILT AROUND PEOPLE</div><h2>Make every plan<br/>a little more <em>connected.</em></h2><p>Discover people who share your interests and make space for new experiences.</p></div><div className="testimonial-card"><div className="stars">★★★★★</div><p>“Add verified customer feedback here. Only publish genuine reviews with the reviewer’s permission.”</p><div className="reviewer"><span>KP</span><div><strong>Customer stories</strong><small>Real reviews coming soon</small></div></div></div></div></div></section>

      <section className="faq section" id="faq"><div className="faq-intro"><div className="kicker">HERE TO HELP</div><h2>Questions?<br/><em>Let's clear things up.</em></h2><p>Find quick answers about discovering companions and joining KoPartner.</p><a className="under-link" href="mailto:help@kopartner.in">Email support <b>↗</b></a></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={faq===i?"faq-row faq-open":"faq-row"} key={q}><button onClick={()=>setFaq(faq===i?-1:i)} aria-expanded={faq===i}><span>{q}</span><b>{faq===i?"−":"+"}</b></button>{faq===i&&<p>{a}</p>}</div>)}</div></section>

      <section className="final-cta"><div className="section final-inner"><div className="kicker kicker-light">YOUR NEXT EXPERIENCE IS WAITING</div><h2>Find your people.<br/><em>Make a plan.</em></h2><p>Download KoPartner and discover companions for the things you love doing.</p><a href={appUrl} target="_blank" rel="noreferrer" className="btn btn-lime">Get started with KoPartner <b>↗</b></a></div></section>
    </main>

    <footer className="footer"><div className="section footer-main"><div className="footer-brand"><a className="logo logo-light" href="#home"><span className="logo-mark">K</span><span>KoPartner<small>REAL PEOPLE. SHARED EXPERIENCES.</small></span></a><p>Discover. Connect. Book. Enjoy.</p></div><div className="footer-col"><small>EXPLORE</small><a href="#services">Services</a><a href="#how">How it works</a><a href="#partners">Become a KoPartner</a></div><div className="footer-col"><small>SUPPORT</small><a href="#faq">FAQs</a><a href="mailto:help@kopartner.in">help@kopartner.in</a><a href="tel:+918796371910">+91 87963 71910</a></div><div className="footer-col"><small>PLATFORM</small><a href={appUrl} target="_blank" rel="noreferrer">Android app ↗</a><a href="https://kopartner.in/" target="_blank" rel="noreferrer">KoPartner.in ↗</a><a href="#home">Back to top ↑</a></div></div><div className="section footer-bottom"><span>© {new Date().getFullYear()} KoPartner. All rights reserved.</span><span>Professional companionship. Respectful connections.</span></div></footer>
    {toast && <div className="toast" role="status">{toast}</div>}
  </div>;
}
export default App;