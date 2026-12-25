export function Manifesto() {
  return <main>
    <section className="page-hero"><p className="eyebrow">THE NOTAM MANIFESTO</p><h1>THE LOOK IS YOURS.<br />THE MEANING IS YOURS.</h1></section>
    <section className="manifesto-layout section"><div className="manifesto-big">A LIFESTYLE<br />BRAND.</div><div className="manifesto-copy"><p>NOTAM A LIFESTYLE is the bridge between corporate and casual dressing.</p><p>We believe clothing should move with you — from the room where decisions are made to the moments where you simply live.</p><p>“We give you the look, you give it the meaning”, because each piece is only a physical extension of who you already are.</p></div></section>
  </main>;
}

export function Contact() {
  return <main>
    <section className="page-hero"><p className="eyebrow">CONTACT / CONSULTATION</p><h1>LET'S TALK.</h1><p>Questions about a drop, sizing, styling, or a private consultation?</p></section>
    <section className="section contact-grid"><div><p className="eyebrow">REACH THE CLUB</p><h2>We'd love to hear from you.</h2><p>Use the details below to connect with NOTAM A LIFESTYLE.</p><div className="contact-links"><a href="https://wa.me/" target="_blank" rel="noreferrer">WhatsApp →</a><a href="#" aria-label="Instagram">Instagram →</a><a href="mailto:hello@notamalifestyle.com">Email →</a></div></div><form className="contact-form" onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset(); }}><input type="text" placeholder="Your name" required /><input type="email" placeholder="Your email" required /><input type="tel" placeholder="Phone number" /><textarea rows={6} placeholder="How can we help?" required /><button className="btn btn-dark" type="submit">Send enquiry</button></form></section>
  </main>;
}
