import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, ArrowUpRight, Layers, Sprout, Mountain, Sun, Leaf, Menu, X, Satellite, Check, Mail } from 'lucide-react';
import './styles.css';

const applications = [
  { name: 'Farmers', tag: 'UNDERSTAND YOUR FIELD', title: 'Show what happened, and what may come next.', description: 'Review a field’s history and recovery outlook to support conversations about claims, loans and insurance.', points: ['Field-level land history', 'A clear 0–1 score per hectare', 'Recovery outlook for the coming years'], icon: Sprout },
  { name: 'Finance & insurance', tag: 'EVIDENCE FOR DECISIONS', title: 'See the potential beyond today’s condition.', description: 'Give banks, insurers and investors a first view of damaged farmland before committing to a closer assessment.', points: ['Compare land condition over time', 'Identify fields showing recovery', 'Inform lending, coverage and investment'], icon: Mountain },
  { name: 'Public recovery', tag: 'PRIORITIZE THE NEXT STEP', title: 'Focus recovery efforts where they matter.', description: 'Help authorities, donors and recovery teams monitor affected regions and prioritize where to investigate or offer support.', points: ['Regional monitoring', 'Field-by-field recovery signals', 'Evidence for planning and follow-up'], icon: Layers },
];

function Brand() { return <a className="brand" href="#home" aria-label="Orbital Templars home"><span className="crest"><img src="/assets/logo.png" alt="" /></span><span>Orbital<br />Templars</span></a>; }

function DemoVideo({ className = '', loading = 'eager' }) {
  const description = 'PlowBack demo showing satellite farmland scores changing over time';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return <img className={className} src="/assets/plowback-still.png" alt={description} loading={loading} />;
  }
  return <video className={className} src="/assets/plowback-demo.mp4" poster="/assets/plowback-still.png" aria-label={description} autoPlay muted loop playsInline preload="metadata" />;
}

function App() {
  const [menu, setMenu] = useState(false), [active, setActive] = useState(0);
  const [formStatus, setFormStatus] = useState(''), [sending, setSending] = useState(false);
  const a = applications[active];
  async function sendEnquiry(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setSending(true);
    setFormStatus('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      if (!response.ok) throw new Error('Your message could not be sent. Please try again.');
      form.reset();
      setFormStatus('Your message has been sent. Thank you.');
    } catch (error) {
      setFormStatus(error.message || 'Your message could not be sent. Please try again.');
    } finally {
      setSending(false);
    }
  }
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header id="home"><div className="header-inner"><Brand /><button className="menu-toggle" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button><nav id="navigation" className={menu ? 'open' : ''} aria-label="Main navigation" onClick={() => setMenu(false)}><a href="#platform">Platform</a><a href="#applications">Applications</a><a href="#mission">Our mission</a><a className="button small" href="#contact">Get in touch <ArrowUpRight size={17} /></a></nav></div></header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title"><div className="hero-copy"><p className="eyebrow">PlowBack · by Orbital Templars</p><span className="gold-rule" /><h1 id="hero-title">See the land.<br />Understand its<br className="desktop-break" /> recovery.</h1><p className="intro">PlowBack turns satellite and geospatial data into clear evidence about farmland condition, history and recovery potential.</p><div className="hero-actions"><a className="button" href="#platform">Explore the platform <ArrowRight /></a><a className="text-link" href="#mission">Our mission</a></div><div className="hero-note"><span /> A clearer view, field by field</div></div><div className="hero-visual"><DemoVideo className="landscape" /><div className="image-shade" /><div className="orbit" aria-hidden="true"><i /></div><div className="insight-card"><div className="card-kicker"><span /> PlowBack platform</div><h2>Land recovery</h2><span className="gold-rule" /><div className="metric"><Layers size={24} /><span>0–1 score per hectare</span></div><div className="metric"><Sun className="gold-icon" size={24} /><span>Past land condition</span></div><div className="metric"><Leaf size={24} /><span>Recovery forecast</span></div><p className="illustration-label">Platform demo · Illustrative view</p></div><span className="image-caption"><Satellite size={16} /> From satellite data to field insight</span></div></section>
      <section className="benefits" id="platform"><div className="section-heading"><p className="eyebrow">The PlowBack platform</p><h2>Pick a region. See the story of its fields.</h2><span className="gold-rule" /></div><div className="benefit-grid">{[[Layers, 'Choose a region', 'Select a country and region on the map to explore farmland field by field.'], [Sprout, 'Read the score', 'See a 0–1 score per hectare alongside the land’s recorded history.'], [Mountain, 'Explore the forecast', 'Review which affected fields may recover, and when, to guide the next assessment.']].map(([Icon, title, body]) => <article key={title}><Icon className="feature-icon" strokeWidth={1.2} /><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></section>
      <div className="statement"><span /><p>From satellite signals to grounded decisions</p><span /></div>
      <section className="applications section-pad" id="applications"><div className="section-top"><div><p className="eyebrow">Built for decisions on the ground</p><h2>One platform.<br />Many ways forward.</h2></div><p className="section-description">Land history and recovery forecasts can help people decide where to look closer, invest or direct support.</p></div><div className="tabs" role="tablist" aria-label="Applications">{applications.map((item, i) => <button key={item.name} role="tab" id={'tab-' + i} aria-selected={active === i} aria-controls="application-panel" tabIndex={active === i ? 0 : -1} className={active === i ? 'active' : ''} onClick={() => setActive(i)} onKeyDown={e => { let n; if (e.key === 'ArrowRight') n = (i + 1) % applications.length; if (e.key === 'ArrowLeft') n = (i + applications.length - 1) % applications.length; if (e.key === 'Home') n = 0; if (e.key === 'End') n = applications.length - 1; if (n !== undefined) { e.preventDefault(); setActive(n); document.getElementById('tab-' + n).focus(); } }}>{item.name}<ArrowUpRight size={18} /></button>)}</div><div className="application-panel" id="application-panel" role="tabpanel" aria-labelledby={'tab-' + active}><div className="application-art"><DemoVideo loading="lazy" /><span className="art-label"><a.icon size={21} />{a.name}</span><span className="coordinate">PLOWBACK / PLATFORM DEMO</span></div><div className="application-copy"><p className="eyebrow">{a.tag}</p><h3>{a.title}</h3><p>{a.description}</p><ul>{a.points.map(p => <li key={p}><Check size={18} />{p}</li>)}</ul><a href="#contact" className="text-link">Start a conversation <ArrowRight size={18} /></a></div></div></section>
      <section className="mission section-pad" id="mission"><div><p className="eyebrow">Our mission</p><h2>Find tomorrow’s<br />valuable land, today.</h2></div><div><p className="mission-lead">A damaged field is more than a snapshot of its condition today.</p><p>We’re building PlowBack to show which farmland can be farmed again. By turning satellite observations into an understandable score, land history and recovery forecast, we aim to give farmers, investors and recovery teams evidence for their next decision.</p><a className="text-link" href="#contact">Let’s look ahead, together <ArrowRight size={18} /></a></div></section>
      <section className="contact section-pad" id="contact">
        <div>
          <p className="eyebrow">Start with a question</p>
          <h2>What potential<br />do you see?</h2>
          <p>Tell us about the farmland, challenge or opportunity you’re exploring.</p>
          <div className="local-note"><Mail size={20} /><span>Your enquiry will be emailed to paulsavu99@gmail.com.</span></div>
        </div>
        <form onSubmit={sendEnquiry} onChange={() => setFormStatus('')}>
          <div className="form-row"><label>Your name<input name="name" autoComplete="name" required maxLength={120} placeholder="Full name" /></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={200} placeholder="you@example.com" /></label></div>
          <label>I’m interested in<select name="interest"><option>Farming</option><option>Finance & insurance</option><option>Public recovery</option><option>Research & collaboration</option></select></label>
          <label>Your idea<textarea name="message" required rows={4} maxLength={4000} placeholder="Tell us a little about your project…" /></label>
          <button className="button" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send enquiry'} <Mail size={18} /></button>
          <p className="form-status" role="status">{formStatus}</p>
        </form>
      </section>
    </main>
    <footer><Brand /><p>Satellite insight. Grounded ambition.</p><a href="#home">Back to top ↑</a><small>© {new Date().getFullYear()} Orbital Templars</small></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
