import { useState } from 'react'
import { ArrowUpRight, ArrowRight, Menu, X, Mic, MessageCircle, Sparkles, Heart, Clock3, Check, Play, AudioLines } from 'lucide-react'

const steps = [
  { number: '01', title: 'Find your person', text: 'Get paired with someone who wants to grow just like you.', icon: MessageCircle },
  { number: '02', title: 'Start talking', text: 'Pick a prompt or go with the flow. Five minutes is all it takes.', icon: Mic },
  { number: '03', title: 'Grow together', text: 'Share kind, helpful feedback. Every conversation makes you better.', icon: Heart },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const openSignup = () => { setModalOpen(true); setMenuOpen(false) }
  const submitSignup = (e) => { e.preventDefault(); if (email.trim()) setSubmitted(true) }

  return (
    <div className="site-shell">
      <header className="navbar">
        <a className="brand" href="#home" aria-label="SpeakSpace home">
          <span className="brand-mark"><AudioLines size={20} strokeWidth={2.5} /></span>
          <span>speakspace<span className="brand-dot">.</span></span>
        </a>
        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#our-approach" onClick={() => setMenuOpen(false)}>Our approach</a>
          <a href="#community" onClick={() => setMenuOpen(false)}>Community</a>
          <button className="mobile-cta" onClick={openSignup}>Get started <ArrowUpRight size={16}/></button>
        </nav>
        <div className="nav-actions">
          <button className="login-btn" onClick={openSignup}>Log in</button>
          <button className="nav-cta" onClick={openSignup}>Get started <ArrowUpRight size={16}/></button>
        </div>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"/> A little practice. A lot more confidence.</div>
            <h1>Find your voice.<br/><span>One conversation</span><br/>at a time.</h1>
            <p className="hero-sub">You don’t have to be a great speaker to start. Just show up, meet someone new, and let the words come.</p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={openSignup}>Find a speaking partner <ArrowUpRight size={18}/></button>
              <a className="text-link" href="#how-it-works"><span className="play-icon"><Play size={12} fill="currentColor"/></span> See how it works</a>
            </div>
            <div className="social-proof">
              <div className="avatar-stack"><span className="avatar avatar-a">A</span><span className="avatar avatar-b">M</span><span className="avatar avatar-c">J</span><span className="avatar avatar-d">S</span></div>
              <div><strong>Your people are out there.</strong><span>Practice with a community that gets it.</span></div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Illustration of a friendly speaking practice session">
            <div className="hero-side-note hero-side-left"><span className="doodle-star">✳</span><strong>Little by little.</strong><p>Every “hello”<br/>is progress.</p><span className="doodle-line">〰</span></div>
            <div className="hero-side-note hero-side-right"><span className="doodle-heart">♡</span><strong>Your voice matters.</strong><p>No perfect words.<br/>Just be you.</p><span className="doodle-arrow">↘</span></div>
            <div className="session-card">
              <div className="session-top"><span className="live-pill"><i/> SESSION LIVE</span><span className="session-time"><Clock3 size={13}/> 05:00</span></div>
              <div className="people-row">
                <div className="person person-one"><div className="person-face">☺</div><div className="person-body"/></div>
                <div className="connection"><span/><span/><span/></div>
                <div className="person person-two"><div className="person-face">☺</div><div className="person-body"/></div>
              </div>
              <div className="person-labels"><div><strong>Alex</strong><span>Here to practice</span></div><div><strong>You</strong><span>Finding your flow</span></div></div>
              <div className="prompt-box"><span className="prompt-label"><Sparkles size={13}/> TODAY’S PROMPT</span><p>“What’s something you could talk about for hours?”</p></div>
              <div className="waveform">{Array.from({length:35}, (_,i)=><i key={i} style={{height:`${9+((i*17+Math.sin(i)*12)%31)}px`}}/>)}</div>
              <div className="session-bottom"><span><span className="mic-dot"/> You’re doing great</span><span className="feedback-mini"><Heart size={13} fill="currentColor"/> Kind feedback</span></div>
            </div>
            <div className="floating-note note-top"><span className="note-icon"><Heart size={15} fill="currentColor"/></span><div><strong>Zero judgment.</strong><small>Just real practice.</small></div></div>
            <div className="floating-note note-bottom"><span className="note-icon note-yellow"><AudioLines size={16}/></span><div><strong>Small steps count.</strong><small>5 minutes at a time.</small></div></div>
            <div className="visual-caption"><strong>A safe space to speak up.</strong><span>✳</span><p>Meet someone new. Take a breath. Start talking.</p><button className="visual-cta" onClick={openSignup}>Start a 5-minute conversation <ArrowRight size={16}/></button></div>
          </div>
        </section>

        <section className="how-section section-wrap" id="how-it-works">
          <div className="section-heading"><div className="eyebrow"><span className="eyebrow-dot"/> SIMPLE BY DESIGN</div><h2>Confidence isn’t found.<br/><span>It’s practiced.</span></h2><p>Forget the pressure to sound perfect. Here’s how we make showing up feel easy.</p></div>
          <div className="steps-grid">{steps.map(({number,title,text,icon:Icon})=><article className="step-card" key={number}><div className="step-top"><span>{number}</span><div className="step-icon"><Icon size={21}/></div></div><h3>{title}</h3><p>{text}</p><a href="#community" aria-label={`Learn more about ${title}`}><ArrowUpRight size={18}/></a></article>)}</div>
        </section>

        <section className="approach-section section-wrap" id="our-approach">
          <div className="approach-art"><div className="soft-circle circle-large"/><div className="soft-circle circle-small"/><div className="quote-card"><span>“</span><p>You don’t need to be fearless. You just need a place to begin.</p><div className="quote-line"/></div><div className="approach-sticker">YOUR PACE.<br/>YOUR SPACE.</div></div>
          <div className="approach-copy"><div className="eyebrow"><span className="eyebrow-dot"/> THE SPEAKSPACE PROMISE</div><h2>Nervous?<br/><span>You belong here.</span></h2><p>We get it. Starting a conversation can feel like a big deal. That’s why SpeakSpace is built around people who are learning too—not judging.</p><ul><li><Check size={16}/> Match with fellow beginners</li><li><Check size={16}/> Conversation prompts when you need them</li><li><Check size={16}/> Encouragement, never criticism</li></ul><button className="primary-btn" onClick={openSignup}>Try the “I’m nervous” mode <ArrowUpRight size={18}/></button></div>
        </section>

        <section className="closing section-wrap" id="community"><div className="closing-inner"><div className="closing-spark">✳</div><div className="eyebrow"><span className="eyebrow-dot"/> YOUR NEXT CONVERSATION STARTS HERE</div><h2>A better speaker<br/>starts with <span>hello.</span></h2><p>One small conversation could change how you show up tomorrow.</p><button className="primary-btn" onClick={openSignup}>Let’s get talking <ArrowUpRight size={18}/></button><div className="closing-footnote"><span><Mic size={14}/> 5-minute sessions</span><span><Heart size={14}/> Beginner-friendly</span><span><Sparkles size={14}/> Always growing</span></div></div></section>
      </main>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark"><AudioLines size={18}/></span><span>speakspace<span className="brand-dot">.</span></span></a><span>Made for the words you’re still learning to say.</span><span>© 2026 SpeakSpace</span></footer>

      {modalOpen && <div className="modal-backdrop" onClick={() => setModalOpen(false)}><div className="signup-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e => e.stopPropagation()}><button className="modal-close" aria-label="Close" onClick={() => setModalOpen(false)}><X size={20}/></button>{submitted ? <div className="success-state"><div className="success-icon"><Check size={26}/></div><h2>You’re on the list.</h2><p>Thanks for your interest in SpeakSpace. We’ll be in touch when your first conversation is ready.</p><button className="primary-btn" onClick={() => setModalOpen(false)}>Sounds good <ArrowRight size={17}/></button></div> : <><div className="modal-eyebrow"><span className="eyebrow-dot"/> YOUR FIRST STEP</div><h2 id="modal-title">Let’s find<br/><span>your voice.</span></h2><p>Join the SpeakSpace community. Your next conversation is closer than you think.</p><form onSubmit={submitSignup}><label htmlFor="email">Your email address</label><input id="email" type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} required/><button className="primary-btn" type="submit">Get early access <ArrowUpRight size={18}/></button></form><small className="modal-note">No pressure. No judgment. Just practice.</small></>}</div></div>}
    </div>
  )
}

export default App
