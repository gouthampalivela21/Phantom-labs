export default function HomePage() {
  return (
    <main id="home">
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">A study in<br /><em>presence</em></h1>
          <p className="hero-deck">Portraits shaped by light, character<br className="desktop-break" /> and quiet detail.</p>
        </div>
        <figure className="hero-image">
          <img
            src="/assets/hero-portrait.jpg"
            alt="A woman in an ivory embroidered gown, seated in a softly lit traditional interior"
            fetchPriority="high"
          />
        </figure>
      </section>

      <section className="collection-section" aria-labelledby="collection-title">
        <div className="collection-heading">
          <p className="eyebrow">The Collection</p>
          <h2 id="collection-title">Images made to stay with you</h2>
        </div>
        <div className="collection-grid">
          <article className="collection-card">
            <img src="/assets/collection-character.jpg" alt="Portrait in a warm, softly lit interior" />
            <h3>Character</h3>
            <p>Portraits with depth and perspective.</p>
          </article>
          <article className="collection-card">
            <img src="/assets/collection-light.jpg" alt="Portrait shaped by soft natural light" />
            <h3>Light</h3>
            <p>The mood that reveals what’s real.</p>
          </article>
          <article className="collection-card">
            <img src="/assets/collection-presence.jpg" alt="Portrait conveying a quiet sense of presence" />
            <h3>Presence</h3>
            <p>A sense of self, made tangible.</p>
          </article>
        </div>
      </section>

      <div className="portrait-image-divider" aria-hidden="true" />
      <section className="portrait-image-long" aria-labelledby="portrait-image-title">
        <img src="/assets/portrait-feature.jpg" alt="A portrait in a softly lit traditional interior" loading="lazy" />
        <div className="portrait-image-overlay">
          <p>A considered perspective</p>
          <h2 id="portrait-image-title">A new perspective on portraits.</h2>
        </div>
      </section>

      <section className="quote-strip" aria-label="Studio philosophy">
        <blockquote>“A portrait should feel like meeting yourself again.”</blockquote>
      </section>

      <section className="approach-section" aria-labelledby="approach-title">
        <figure className="approach-image">
          <img src="/assets/approach-portrait.jpg" alt="Portrait in a softly lit traditional interior" loading="lazy" />
        </figure>
        <div className="approach-copy">
          <h2 id="approach-title">A considered<br />way of seeing</h2>
          <p>Each session is a collaboration — a chance to slow down, look a little closer and create images that feel honest, intentional and distinctly yours.</p>
        </div>
      </section>

      <section className="experience-section" aria-labelledby="experience-title">
        <p className="eyebrow">The Experience</p>
        <h2 id="experience-title">From first conversation to final frame</h2>
        <div className="experience-steps">
          <article className="experience-step">
            <h3><span>01</span> Conversation</h3>
            <p>We begin with a relaxed conversation about you, your ideas and what you’d like to create.</p>
          </article>
          <article className="experience-step">
            <h3><span>02</span> The Session</h3>
            <p>A focused, unhurried session in a calm and supportive environment.</p>
          </article>
          <article className="experience-step">
            <h3><span>03</span> The Edit</h3>
            <p>A careful, considered edit — a refined collection of images with lasting impact.</p>
          </article>
        </div>
      </section>

      <section className="portrait-studies" aria-label="Portrait studies">
        <article className="portrait-study">
          <img src="/assets/study-artist.jpg" alt="Portrait study in an ivory gown" loading="lazy" />
          <h2>The Artist</h2>
          <p>A personal exploration in form and feeling.</p>
        </article>
        <article className="portrait-study">
          <img src="/assets/study-muse.jpg" alt="Portrait study in warm, quiet light" loading="lazy" />
          <h2>The Muse</h2>
          <p>A study in expression, movement and mood.</p>
        </article>
      </section>

      <section className="quote-strip" aria-label="Studio motto">
        <blockquote>“Create | Capture | Cherish”</blockquote>
      </section>

      <section className="full-screen-frame" aria-label="Full-screen portrait photograph">
        <img src="/assets/closing-portrait.jpg" alt="Portrait in a softly lit traditional interior" loading="lazy" />
      </section>
    </main>
  );
}
