import { useRef, useState } from "react";

const collectionCards = [
  { image: "collection-character.jpg", alt: "Portrait in a warm, softly lit interior", title: "Character", description: "Portraits with depth and perspective." },
  { image: "collection-light.jpg", alt: "Portrait shaped by soft natural light", title: "Light", description: "The mood that reveals what’s real." },
  { image: "collection-presence.jpg", alt: "Portrait conveying a quiet sense of presence", title: "Presence", description: "A sense of self, made tangible." },
  { image: "collection-movement.jpg", alt: "Portrait study exploring natural movement", title: "Movement", description: "A study in gesture, rhythm and grace." },
  { image: "collection-detail.jpg", alt: "Close portrait study focused on small details", title: "Detail", description: "The quiet details that make a portrait yours." },
  { image: "collection-memory.jpg", alt: "Portrait preserving a personal moment", title: "Memory", description: "Moments made lasting, held in a frame." },
  { image: "collection-expression.jpg", alt: "Portrait study centered on a thoughtful expression", title: "Expression", description: "A passing expression, held in time." },
  { image: "collection-stillness.jpg", alt: "Quiet portrait in a calm, softly lit setting", title: "Stillness", description: "A little room to pause and simply be." },
  { image: "collection-connection.jpg", alt: "Portrait capturing a close personal connection", title: "Connection", description: "The subtle ties that bring us closer." },
];

const studyCards = [
  { image: "study-artist.jpg", alt: "Portrait study in an ivory gown", title: "The Artist", description: "A personal exploration in form and feeling." },
  { image: "study-muse.jpg", alt: "Portrait study in warm, quiet light", title: "The Muse", description: "A study in expression, movement and mood." },
  { image: "study-dreamer.jpg", alt: "Portrait study capturing a quiet, thoughtful mood", title: "The Dreamer", description: "A quiet study in imagination and possibility." },
  { image: "study-poet.jpg", alt: "Portrait study shaped by thoughtful expression", title: "The Poet", description: "A portrait shaped by thought and feeling." },
  { image: "study-wanderer.jpg", alt: "Portrait study in a natural outdoor setting", title: "The Wanderer", description: "Finding beauty in the spaces between." },
  { image: "study-keeper.jpg", alt: "Portrait study holding a tender, lasting moment", title: "The Keeper", description: "Holding close the moments that matter." },
];

export default function HomePage() {
  const [activeCard, setActiveCard] = useState(0);
  const collectionTrack = useRef(null);
  const cardRefs = useRef([]);
  const [activeStudy, setActiveStudy] = useState(0);
  const studiesTrack = useRef(null);
  const studyRefs = useRef([]);

  const scrollToCard = (index) => {
    const track = collectionTrack.current;
    const card = cardRefs.current[0];
    if (!track || !card) return;
    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const pageSize = Math.max(1, Math.floor((track.clientWidth + gap) / (card.offsetWidth + gap)));
    const lastPageStart = Math.max(0, collectionCards.length - pageSize);
    const pageStarts = [];
    for (let start = 0; start < collectionCards.length; start += pageSize) {
      const alignedStart = Math.min(start, lastPageStart);
      if (pageStarts[pageStarts.length - 1] !== alignedStart) pageStarts.push(alignedStart);
    }
    const currentPage = pageStarts.reduce((closest, start, page) =>
      Math.abs(start - activeCard) < Math.abs(pageStarts[closest] - activeCard) ? page : closest, 0);
    const direction = index >= activeCard ? 1 : -1;
    const nextPage = (currentPage + direction + pageStarts.length) % pageStarts.length;
    const pageStart = pageStarts[nextPage];
    setActiveCard(pageStart);
    const firstCardOnPage = cardRefs.current[pageStart];
    const left = firstCardOnPage.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    track.scrollTo({ left, behavior: "smooth" });
  };

  const updateActiveCard = () => {
    const track = collectionTrack.current;
    if (!track) return;
    const trackLeft = track.getBoundingClientRect().left;
    const nearestCard = cardRefs.current.reduce((closest, card, index) => {
      if (!card) return closest;
      const distance = Math.abs(card.getBoundingClientRect().left - trackLeft);
      return distance < closest.distance ? { index, distance } : closest;
    }, { index: 0, distance: Infinity });
    setActiveCard(nearestCard.index);
  };

  const scrollStudies = (index) => {
    const track = studiesTrack.current;
    const firstCard = studyRefs.current[0];
    if (!track || !firstCard) return;
    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const pageSize = Math.max(1, Math.floor((track.clientWidth + gap) / (firstCard.offsetWidth + gap)));
    const lastPageStart = Math.max(0, studyCards.length - pageSize);
    const pageStarts = [];
    for (let start = 0; start < studyCards.length; start += pageSize) {
      const alignedStart = Math.min(start, lastPageStart);
      if (pageStarts[pageStarts.length - 1] !== alignedStart) pageStarts.push(alignedStart);
    }
    const currentPage = pageStarts.reduce((closest, start, page) =>
      Math.abs(start - activeStudy) < Math.abs(pageStarts[closest] - activeStudy) ? page : closest, 0);
    const direction = index >= activeStudy ? 1 : -1;
    const nextPage = (currentPage + direction + pageStarts.length) % pageStarts.length;
    const pageStart = pageStarts[nextPage];
    setActiveStudy(pageStart);
    const card = studyRefs.current[pageStart];
    const left = card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    track.scrollTo({ left, behavior: "smooth" });
  };

  const updateActiveStudy = () => {
    const track = studiesTrack.current;
    if (!track) return;
    const trackLeft = track.getBoundingClientRect().left;
    const nearestCard = studyRefs.current.reduce((closest, card, index) => {
      if (!card) return closest;
      const distance = Math.abs(card.getBoundingClientRect().left - trackLeft);
      return distance < closest.distance ? { index, distance } : closest;
    }, { index: 0, distance: Infinity });
    setActiveStudy(nearestCard.index);
  };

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
          <div>
            <p className="eyebrow">The Collection</p>
            <h2 id="collection-title">Images made to stay with you</h2>
          </div>
          <div className="collection-controls" aria-label="Collection carousel controls">
            <span>{String(activeCard + 1).padStart(2, "0")} / {String(collectionCards.length).padStart(2, "0")}</span>
            <button type="button" aria-label="Previous collection card" onClick={() => scrollToCard(activeCard - 1)}>←</button>
            <button type="button" aria-label="Next collection card" onClick={() => scrollToCard(activeCard + 1)}>→</button>
          </div>
        </div>
        <div className="collection-grid" ref={collectionTrack} onScroll={updateActiveCard}>
          {collectionCards.map((card, index) => (
            <article className="collection-card" key={card.title} ref={(element) => { cardRefs.current[index] = element; }}>
              <img src={`/assets/${card.image}`} alt={card.alt} />
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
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
        <div className="portrait-studies__controls" aria-label="Portrait study carousel controls">
          <span>{String(activeStudy + 1).padStart(2, "0")} / {String(studyCards.length).padStart(2, "0")}</span>
          <button type="button" aria-label="Previous portrait study" onClick={() => scrollStudies(activeStudy - 1)}>←</button>
          <button type="button" aria-label="Next portrait study" onClick={() => scrollStudies(activeStudy + 1)}>→</button>
        </div>
        <div className="portrait-studies__track" ref={studiesTrack} onScroll={updateActiveStudy}>
          {studyCards.map((card, index) => (
            <article className="portrait-study" key={card.title} ref={(element) => { studyRefs.current[index] = element; }}>
              <img src={`/assets/${card.image}`} alt={card.alt} loading="lazy" />
              <h2>{card.title}</h2>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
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
