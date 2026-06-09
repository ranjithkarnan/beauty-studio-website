import { AnimatePresence, motion } from "framer-motion";
import  React, { useMemo, useState } from "react";
import {
  FaCalendarAlt,
  FaCheck,
  FaChevronDown,
  FaEnvelope,
  FaGift,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaRegStar,
  FaSearchPlus,
  FaSpa,
  FaStar,
  FaTimes,
  FaWhatsapp
} from "react-icons/fa";

const heroImage = "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1800&q=85";

const services = [
  { group: "Makeup Services", name: "Bridal Makeup", price: 24999, duration: "4 hrs", image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80", text: "HD bridal glam with skin prep, draping, lashes, and long-wear finish." },
  { group: "Makeup Services", name: "Engagement Makeup", price: 14999, duration: "3 hrs", image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=80", text: "Soft luminous makeup designed for rings, portraits, and celebration lighting." },
  { group: "Makeup Services", name: "Reception Makeup", price: 17999, duration: "3 hrs", image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80", text: "Elegant evening finish with sculpted definition and graceful shine control." },
  { group: "Makeup Services", name: "Party Makeup", price: 6999, duration: "90 mins", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80", text: "Fresh occasion makeup for cocktails, festivals, shoots, and milestone events." },
  { group: "Hair Services", name: "Hair Styling", price: 3999, duration: "75 mins", image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80", text: "Polished waves, buns, braids, and editorial styling for any occasion." },
  { group: "Hair Services", name: "Hair Spa", price: 2999, duration: "60 mins", image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80", text: "Restorative scalp and strand ritual for softer, glossier hair." },
  { group: "Hair Services", name: "Hair Coloring", price: 7999, duration: "3 hrs", image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=80", text: "Bespoke color consultation, glossing, toning, and premium care finish." },
  { group: "Hair Services", name: "Hair Treatments", price: 5999, duration: "2 hrs", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80", text: "Strength, smoothening, hydration, and repair treatments tailored to your hair." },
  { group: "Skin Care", name: "Facials", price: 3499, duration: "75 mins", image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80", text: "Glow facial with cleansing, exfoliation, massage, masque, and serum infusion." },
  { group: "Skin Care", name: "Skin Treatments", price: 4999, duration: "90 mins", image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80", text: "Targeted brightening, hydration, and texture support with expert consultation." },
  { group: "Skin Care", name: "Cleanup Services", price: 1999, duration: "45 mins", image: "https://images.unsplash.com/photo-1570174006382-148305ce4972?auto=format&fit=crop&w=900&q=80", text: "Quick refresh for clear, clean, balanced skin before your next event." },
  { group: "Nail Services", name: "Nail Art", price: 2499, duration: "60 mins", image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80", text: "Minimal, bridal, chrome, floral, and statement nail art." },
  { group: "Nail Services", name: "Manicure", price: 1599, duration: "45 mins", image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=80", text: "Cuticle care, shaping, massage, polish, and refined hand finish." },
  { group: "Nail Services", name: "Pedicure", price: 1799, duration: "50 mins", image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=80", text: "Relaxing foot care with scrub, massage, polish, and heel softening." }
];

const packages = [
  { name: "Silver", price: "₹29,999", tag: "Ceremony Ready", items: ["Bridal HD makeup", "Basic hair styling", "Saree or lehenga draping", "False lashes", "Touch-up kit"] },
  { name: "Gold", price: "₹49,999", tag: "Most Loved", featured: true, items: ["Trial consultation", "Bridal HD makeup", "Premium hair styling", "Engagement makeup", "Skin prep facial", "Priority schedule"] },
  { name: "Platinum", price: "₹79,999", tag: "Luxury Bridal Journey", items: ["Three-event makeup", "Pre-wedding skincare", "Hair color gloss", "Nail art session", "Senior artist", "On-location team"] }
];

const gallery = [
  ["Bridal Makeup", "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80"],
  ["Hair Styling", "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=900&q=80"],
  ["Nail Art", "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=900&q=80"],
  ["Studio Work", "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80"],
  ["Before & After", "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80"],
  ["Bridal Makeup", "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80"],
  ["Hair Styling", "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=80"],
  ["Studio Work", "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80"]
].map(([category, image], index) => ({ id: index + 1, category, image }));

const testimonials = [
  { name: "Aarohi Mehta", service: "Bridal Makeup", review: "My wedding look stayed flawless through tears, lights, and dancing. The team felt calm, premium, and deeply professional.", image: "https://images.unsplash.com/photo-1533435137002-455932c8538f?auto=format&fit=crop&w=300&q=80" },
  { name: "Nisha Kapoor", service: "Hair Styling", review: "They understood my face shape and outfit instantly. The final hair and makeup looked expensive without feeling heavy.", image: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=300&q=80" },
  { name: "Meera Shah", service: "Skin Treatment", review: "The consultation was honest and the facial glow was visible for days. I booked my bridal package the same week.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80" }
];

const team = [
  { name: "Rhea Malhotra", role: "Founder & Bridal Artist", exp: "12 years", spec: "Luxury bridal makeup", image: "https://images.unsplash.com/photo-1587213811864-46e59f6873b1?auto=format&fit=crop&w=700&q=80" },
  { name: "Ira Sen", role: "Hair Director", exp: "9 years", spec: "Editorial buns and waves", image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=700&q=80" },
  { name: "Tara Rao", role: "Skin Therapist", exp: "8 years", spec: "Bridal glow rituals", image: "https://images.unsplash.com/photo-1601935111741-ae98b2b230b0?auto=format&fit=crop&w=700&q=80" }
];

const blog = [
  { category: "Skincare Tips", title: "The 30-Day Glow Plan Before Any Big Event", image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80" },
  { category: "Bridal Beauty Guide", title: "How To Choose Your Bridal Makeup Finish", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80" },
  { category: "Hair Care Advice", title: "Pre-Wedding Hair Rituals That Photograph Beautifully", image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80" },
  { category: "Makeup Tutorials", title: "Soft Glam That Lasts Through Indian Ceremonies", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80" }
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

function SectionTitle({ eyebrow, title, text }) {
  return (
    <motion.div className="section-title" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  );
}

function BeforeAfter({ before, after, label }) {
  const [value, setValue] = useState(52);

  return (
    <div className="compare">
      <img src={after} alt={`${label} after transformation`} loading="lazy" />
      <div className="before" style={{ width: `${value}%` }}>
        <img src={before} alt={`${label} before transformation`} loading="lazy" />
      </div>
      <input aria-label={`${label} before and after comparison`} type="range" min="5" max="95" value={value} onChange={(event) => setValue(event.target.value)} />
      <span className="compare-label left">Before</span>
      <span className="compare-label right">After</span>
    </div>
  );
}

function App() {
  const [activeGallery, setActiveGallery] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const [testimonial, setTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [booking, setBooking] = useState({ name: "", phone: "", email: "", service: "Bridal Makeup", date: "", time: "", message: "" });
  const [success, setSuccess] = useState(false);
  const [calculator, setCalculator] = useState({ makeup: true, hair: true, skin: false, nails: false });

  const galleryItems = activeGallery === "All" ? gallery : gallery.filter((item) => item.category === activeGallery);
  const total = useMemo(() => {
    const prices = { makeup: 24999, hair: 3999, skin: 3499, nails: 2499 };
    return Object.entries(calculator).reduce((sum, [key, active]) => sum + (active ? prices[key] : 0), 0);
  }, [calculator]);

  function updateBooking(event) {
    setBooking({ ...booking, [event.target.name]: event.target.value });
  }

  function submitBooking(event) {
    event.preventDefault();
    if (!booking.name.trim() || !/^[0-9+\-\s]{8,}$/.test(booking.phone) || !booking.date || !booking.time) {
      setSuccess("Please complete your name, phone, date, and time.");
      return;
    }
    setSuccess("Your appointment request is ready. Our concierge will confirm shortly.");
  }

  return (
    <>
      <div className="offer-bar">Bridal season offer: complimentary skin consultation with Gold and Platinum packages</div>
      <nav className="nav">
        <a href="#home" className="brand"><FaSpa /> Veloura</a>
        <div>
          {["About", "Services", "Bridal", "Gallery", "Booking", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>
          ))}
        </div>
      </nav>

      <header id="home" className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(40,32,31,.82), rgba(40,32,31,.36)), url(${heroImage})` }}>
        <div className="floating one" />
        <div className="floating two" />
        <motion.div className="hero-content" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
          <span className="eyebrow">Luxury beauty, bridal artistry, trusted care</span>
          <h1>Enhancing Your Natural Beauty With Elegance</h1>
          <p>Professional bridal makeup, hair styling, skincare and beauty services designed to make every moment special.</p>
          <div className="hero-actions">
            <a className="btn primary" href="#booking"><FaCalendarAlt /> Book Appointment</a>
            <a className="btn ghost" href="#services">View Services</a>
          </div>
        </motion.div>
        <div className="hero-card glass">
          <strong>4.9/5</strong>
          <span>Rated by 1,200+ brides and beauty clients</span>
        </div>
      </header>

      <main>
        <section id="about" className="section split">
          <SectionTitle eyebrow="About Us" title="A Studio Built Around Calm, Craft, And Confidence" text="Veloura blends bridal artistry, skin science, and considered hospitality for women who want beauty that photographs beautifully and still feels like themselves." />
          <div className="story-grid">
            {["12+ Years Experience", "Certified Bridal Artists", "Luxury Hygiene Protocols", "Awarded Beauty Studio"].map((stat, index) => <div className="stat glass" key={stat}><strong>{index === 0 ? "12+" : index === 1 ? "18" : index === 2 ? "100%" : "7"}</strong><span>{stat}</span></div>)}
          </div>
          <div className="timeline">
            {["Consultation and beauty mapping", "Skin, hair, and occasion planning", "Trial looks with honest guidance", "Event-day artistry and aftercare"].map((step, index) => <div key={step}><b>0{index + 1}</b><p>{step}</p></div>)}
          </div>
        </section>

        <section id="services" className="section">
          <SectionTitle eyebrow="Services" title="Signature Beauty Services" text="Premium service cards with transparent pricing, realistic timing, and direct booking actions." />
          <div className="service-grid">
            {services.map((service) => (
              <motion.article className="service-card" key={service.name} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <img src={service.image} alt={service.name} loading="lazy" />
                <div>
                  <span>{service.group}</span>
                  <h3>{service.name}</h3>
                  <p>{service.text}</p>
                  <div className="meta"><b>₹{service.price.toLocaleString("en-IN")}</b><small>{service.duration}</small></div>
                  <a className="mini-btn" href="#booking">Book Now</a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="bridal" className="section blush">
          <SectionTitle eyebrow="Bridal Packages" title="Curated Packages For Every Celebration" />
          <div className="package-grid">
            {packages.map((pack) => (
              <article className={`package ${pack.featured ? "featured" : ""}`} key={pack.name}>
                <span>{pack.tag}</span>
                <h3>{pack.name} Package</h3>
                <strong>{pack.price}</strong>
                {pack.items.map((item) => <p key={item}><FaCheck /> {item}</p>)}
                <a className="btn primary" href="#booking">Reserve Package</a>
              </article>
            ))}
          </div>
        </section>

        <section className="section compact">
          <SectionTitle eyebrow="Pricing Calculator" title="Build Your Beauty Plan" />
          <div className="calculator glass">
            {Object.keys(calculator).map((key) => (
              <label key={key}>
                <input type="checkbox" checked={calculator[key]} onChange={() => setCalculator({ ...calculator, [key]: !calculator[key] })} />
                {key[0].toUpperCase() + key.slice(1)}
              </label>
            ))}
            <strong>Estimated total: ₹{total.toLocaleString("en-IN")}</strong>
          </div>
        </section>

        <section id="gallery" className="section">
          <SectionTitle eyebrow="Gallery" title="Recent Beauty Work" />
          <div className="filters">
            {["All", "Bridal Makeup", "Hair Styling", "Nail Art", "Studio Work", "Before & After"].map((category) => (
              <button className={activeGallery === category ? "active" : ""} onClick={() => setActiveGallery(category)} key={category}>{category}</button>
            ))}
          </div>
          <div className="masonry">
            {galleryItems.map((item) => (
              <button className="gallery-item" key={item.id} onClick={() => setLightbox(item)}>
                <img src={item.image} alt={item.category} loading="lazy" />
                <span><FaSearchPlus /> {item.category}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="section blush">
          <SectionTitle eyebrow="Before & After" title="Transformation Studio" />
          <div className="compare-grid">
            <BeforeAfter label="Bridal glow" before="https://images.unsplash.com/photo-1570174006382-148305ce4972?auto=format&fit=crop&w=900&q=80" after="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80" />
            <BeforeAfter label="Hair transformation" before="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=80" after="https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=900&q=80" />
          </div>
        </section>

        <section className="section split">
          <SectionTitle eyebrow="Testimonials" title="Loved By Brides And Beauty Clients" />
          <div className="testimonial glass">
            <img src={testimonials[testimonial].image} alt={testimonials[testimonial].name} loading="lazy" />
            <div className="stars">{Array.from({ length: 5 }).map((_, index) => <FaStar key={index} />)}</div>
            <p>"{testimonials[testimonial].review}"</p>
            <b>{testimonials[testimonial].name}</b>
            <span>{testimonials[testimonial].service}</span>
            <div className="dots">{testimonials.map((_, index) => <button className={testimonial === index ? "active" : ""} onClick={() => setTestimonial(index)} key={index} />)}</div>
          </div>
        </section>

        <section className="section">
          <SectionTitle eyebrow="Team" title="Your Beauty Experts" />
          <div className="team-grid">
            {team.map((member) => <article className="team" key={member.name}><img src={member.image} alt={member.name} loading="lazy" /><div><h3>{member.name}</h3><p>{member.role}</p><span>{member.exp} | {member.spec}</span></div></article>)}
          </div>
        </section>

        <section className="section blush">
          <SectionTitle eyebrow="Beauty Tips Blog" title="Guides For Radiant Event Beauty" />
          <div className="blog-grid">{blog.map((post) => <article className="blog" key={post.title}><img src={post.image} alt={post.title} loading="lazy" /><span>{post.category}</span><h3>{post.title}</h3></article>)}</div>
        </section>

        <section id="booking" className="section booking-section">
          <SectionTitle eyebrow="Appointment Booking" title="Reserve Your Beauty Experience" />
          <form className="booking-form glass" onSubmit={submitBooking}>
            <input name="name" placeholder="Name" value={booking.name} onChange={updateBooking} required />
            <input name="phone" placeholder="Phone Number" value={booking.phone} onChange={updateBooking} required />
            <input name="email" type="email" placeholder="Email" value={booking.email} onChange={updateBooking} />
            <select name="service" value={booking.service} onChange={updateBooking}>{services.slice(0, 8).map((service) => <option key={service.name}>{service.name}</option>)}</select>
            <input name="date" type="date" value={booking.date} onChange={updateBooking} required />
            <input name="time" type="time" value={booking.time} onChange={updateBooking} required />
            <textarea name="message" placeholder="Message" value={booking.message} onChange={updateBooking} />
            <button className="btn primary" type="submit"><FaCalendarAlt /> Request Appointment</button>
            {success && <p className="success">{success}</p>}
          </form>
        </section>

        <section className="section compact">
          <SectionTitle eyebrow="Membership & Gifts" title="Premium Extras" />
          <div className="extras">
            <article><FaRegStar /><h3>Loyalty Program</h3><p>Earn glow points for visits, bridal referrals, and membership renewals.</p></article>
            <article><FaGift /><h3>Gift Vouchers</h3><p>Purchase beauty gift cards for facials, nails, hair rituals, and packages.</p></article>
            <article><FaInstagram /><h3>Instagram Feed</h3><p>Connect your studio Instagram API token to replace this preview with live work.</p></article>
          </div>
        </section>

        <section className="section blush">
          <SectionTitle eyebrow="FAQ" title="Everything Before You Book" />
          <div className="faq">
            {["How early should I book bridal makeup?", "Can I schedule a trial?", "What is the cancellation policy?", "Do you travel for destination weddings?"].map((question, index) => (
              <div className="faq-item" key={question}>
                <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>{question}<FaChevronDown /></button>
                {openFaq === index && <p>We recommend booking 8-12 weeks in advance. Trials, destination schedules, and cancellations are handled by our concierge after consultation.</p>}
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <SectionTitle eyebrow="Contact Us" title="Visit The Studio" />
          <div className="contact-grid">
            <iframe title="Google Map preview" loading="lazy" src="https://maps.google.com/maps?q=Mumbai%20beauty%20salon&t=&z=13&ie=UTF8&iwloc=&output=embed" />
            <div className="contact-panel glass">
              <p><FaMapMarkerAlt /> 18 Rose Avenue, Mumbai</p>
              <p><FaPhoneAlt /> +91 98765 43210</p>
              <p><FaWhatsapp /> WhatsApp instant booking</p>
              <p><FaEnvelope /> hello@velourabeauty.com</p>
              <a className="btn primary" href="https://wa.me/919876543210">Message On WhatsApp</a>
            </div>
          </div>
        </section>

        <section className="section admin">
          <SectionTitle eyebrow="Admin Dashboard" title="Management Preview" text="Backend-ready panels for appointments, contact inquiries, gallery, and blog management." />
          <div className="admin-grid">
            {["New appointments", "Contact inquiries", "Gallery uploads", "Blog drafts"].map((item, index) => <article key={item}><strong>{[18, 7, 42, 5][index]}</strong><span>{item}</span></article>)}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-cta">
          <div>
            <span>Ready for your glow appointment?</span>
            <h2>Let Veloura design your most confident beauty moment.</h2>
          </div>
          <a className="btn primary" href="#booking"><FaCalendarAlt /> Book Appointment</a>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="brand"><FaSpa /> Veloura</a>
            <p>Premium bridal makeup, hair styling, skincare, nails, and beauty rituals crafted with calm expertise and a luxury studio experience.</p>
            <div className="footer-socials">
              <a href="https://www.instagram.com/" aria-label="Instagram"><FaInstagram /></a>
              <a href="https://wa.me/919876543210" aria-label="WhatsApp"><FaWhatsapp /></a>
              <a href="mailto:hello@velourabeauty.com" aria-label="Email"><FaEnvelope /></a>
            </div>
          </div>

          <div>
            <h3>Explore</h3>
            {["About", "Services", "Bridal", "Gallery", "Booking", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>
            ))}
          </div>

          <div>
            <h3>Services</h3>
            {["Bridal Makeup", "Hair Styling", "Skin Treatments", "Nail Art", "Gift Vouchers"].map((item) => (
              <a key={item} href="#services">{item}</a>
            ))}
          </div>

          <div>
            <h3>Studio</h3>
            <p><FaMapMarkerAlt /> 18 Rose Avenue, Mumbai</p>
            <p><FaPhoneAlt /> +91 98765 43210</p>
            <p><FaEnvelope /> hello@velourabeauty.com</p>
            <p>Open daily: 10 AM - 8 PM</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Veloura Beauty Studio. All rights reserved.</span>
          <span>Luxury beauty experiences for bridal, occasion, and everyday confidence.</span>
        </div>
      </footer>

      <a className="whatsapp" href="https://wa.me/919876543210" aria-label="Book on WhatsApp"><FaWhatsapp /></a>

      <AnimatePresence>
        {lightbox && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button onClick={() => setLightbox(null)}><FaTimes /></button>
            <img src={lightbox.image} alt={lightbox.category} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
