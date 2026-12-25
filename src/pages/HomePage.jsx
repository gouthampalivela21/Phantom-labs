import KidsStories from "../components/KidsStories.jsx";
import { useLayoutEffect, useRef } from "react";

const collectionCards = [
  { image: "collection-character.jpg", alt: "Portrait in a warm, softly lit interior", title: "Character", description: "Portraits with depth and perspective." },
  { image: "collection-light.jpg", alt: "Portrait shaped by soft natural light", title: "Light", description: "The mood that reveals what’s real." },
  { image: "collection-presence.jpg", alt: "Portrait conveying a quiet sense of presence", title: "Presence", description: "A sense of self, made tangible." },
  { image: "collection-detail.jpg", alt: "Close portrait study focused on small details", title: "Detail", description: "The quiet details that make a portrait yours." },
  { image: "collection-memory.jpg", alt: "Portrait preserving a personal moment", title: "Memory", description: "Moments made lasting, held in a frame." },
  { image: "collection-expression.jpg", alt: "Portrait study centered on a thoughtful expression", title: "Expression", description: "A passing expression, held in time." },
  { image: "collection-connection.jpg", alt: "Portrait capturing a close personal connection", title: "Connection", description: "The subtle ties that bring us closer." },
];

function KidsStrip({ photo }) {
  const stripRef = useRef(null);

  useLayoutEffect(() => {
    const strip = stripRef.current;
    const panels = [...strip.children];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let drag = null;
    let step, width, viewport;
    let position = 0;
    let previous = 0;
    let resumeAt = 0;
    let visible = false;
    let paused = false;
    let wheelTravel = 0;
    let lastWheel = 0;

    function paint(time) {
      frame = 0;
      if (!visible || !step) return;
      const autoplay = !reduced.matches && !paused && drag === null;
      if (autoplay && time >= resumeAt && previous) {
        position += Math.min(time - previous, 50) / 4800;
      }
      previous = time;
      const count = panels.length;
      position = ((position % count) + count) % count;
      panels.forEach((panel, index) => {
        // Recycle each panel beyond the viewport, keeping the visible row continuous.
        const offset = (index - position + count + 1) % count - 1;
        panel.style.transform = `translate3d(${(offset - index) * step}px, 0, 0)`;
        const distance = offset + (width - viewport) / (2 * step);
        const depth = Math.min(2, Math.abs(distance));
        const angle = depth * Math.PI / 12;
        // Keep the projected width fixed so the gaps stay even through the curve.
        const scaleX = 1 / (Math.cos(angle) + Math.sin(angle) / 3.5);
        const scaleY = 1 + 0.1 * Math.max(0, depth - 1);
        const image = panel.firstElementChild;
        image.style.transformOrigin = distance < 0 ? "right 80%" : "left 80%";
        image.style.transform = `perspective(${width * 3.5}px) rotateY(${-Math.sign(distance) * angle}rad) scale(${scaleX}, ${scaleY})`;
      });
      if (autoplay) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function measure() {
      width = panels[0].getBoundingClientRect().width;
      viewport = strip.clientWidth;
      step = width + parseFloat(getComputedStyle(strip).columnGap);
      schedule();
    }

    function shift(pixels) {
      position += pixels / step;
      resumeAt = performance.now() + 1400;
      schedule();
    }

    function wheel(event) {
      if (event.ctrlKey || !step) return;
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      const delta = (horizontal ? event.deltaX : event.deltaY) *
        (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport : 1);
      // Let vertical scrolling continue down the page after two cards.
      if (!horizontal && !event.shiftKey) {
        if (event.timeStamp - lastWheel > 350) wheelTravel = 0;
        lastWheel = event.timeStamp;
        if (Math.abs(wheelTravel) >= 2 * step) return;
        wheelTravel += delta;
      }
      event.preventDefault();
      shift(delta);
    }

    function start(event) {
      if (!event.isPrimary || event.button !== 0) return;
      strip.setPointerCapture(event.pointerId);
      drag = event.clientX;
    }
    function move(event) {
      if (drag === null || !event.isPrimary) return;
      shift(drag - event.clientX);
      drag = event.clientX;
    }
    function stop() {
      drag = null;
      shift(0);
    }
    function keydown(event) {
      if (event.key === " ") paused = !paused;
      else if (event.key === "ArrowRight") shift(step);
      else if (event.key === "ArrowLeft") shift(-step);
      else return;
      event.preventDefault();
      schedule();
    }

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      previous = 0;
      schedule();
    });
    visibility.observe(strip);
    const observer = new ResizeObserver(measure);
    observer.observe(strip);
    observer.observe(panels[0]);
    measure();
    reduced.addEventListener("change", schedule);
    strip.addEventListener("keydown", keydown);
    strip.addEventListener("wheel", wheel, { passive: false });
    strip.addEventListener("pointerdown", start);
    strip.addEventListener("pointermove", move);
    strip.addEventListener("lostpointercapture", stop);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      visibility.disconnect();
      reduced.removeEventListener("change", schedule);
      strip.removeEventListener("keydown", keydown);
      strip.removeEventListener("wheel", wheel);
      strip.removeEventListener("pointerdown", start);
      strip.removeEventListener("pointermove", move);
      strip.removeEventListener("lostpointercapture", stop);
    };
  }, []);

  return (
    <div className="kids-gallery__strip" ref={stripRef} tabIndex={0} role="region" aria-label="Kids photo gallery. Arrow keys move photos. Space pauses or resumes.">
      {collectionCards.map(card => (
        <div key={card.image}>
          <img {...photo(card.image, card.alt)} draggable={false} />
        </div>
      ))}
    </div>
  );
}

export default function HomePage({ collection, images = {} }) {
  const crop = { Couple: "429 204", Man: "1073 146" }[collection];
  function photo(name, alt) {
    if (!collection) return { src: "/assets/women/" + name, alt };
    if (images[name]) return { src: "/assets/" + images[name], alt: collection + " portrait" };
    const label = name.split("-").pop().replace(".jpg", "");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="900" height="600" fill="#504b47"/><text x="450" y="310" text-anchor="middle" fill="white" font-family="serif" font-size="32">${collection} / ${label}</text></svg>`;
    return { src: "data:image/svg+xml," + encodeURIComponent(svg), alt: "" };
  }
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  if (collection === "Kids") {
    return (
      <main id="home">
        <section className="kids-hero" aria-label="Kids portraits">
          <img
            src={images["hero-portrait.jpg"] ? "/assets/" + images["hero-portrait.jpg"] : "/assets/collection-cards/kids.jpg"}
            alt="Kids portrait"
            fetchPriority="high"
          />
        </section>
        <section className="kids-gallery" aria-labelledby="kids-title">
          <KidsStrip photo={photo} />
          <div className="kids-gallery__caption">
            <h1 id="kids-title">KIDS</h1>
            <div>
              <a href="/contact">Let’s connect</a>
              <p>A gap-toothed grin, a favourite toy, a moment of stillness. Portraits of your kids just as they are today.</p>
            </div>
          </div>
        </section>
        <KidsStories />
      </main>
    );
  }

  return (
    <main id="home">
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          {collection ? (
            <h1 id="hero-title">{collection}<br /><em>portraits</em></h1>
          ) : (
            <h1 id="hero-title">A study in<br /><em>presence</em></h1>
          )}
          <p className="hero-deck">Portraits shaped by light, character<br className="desktop-break" /> and quiet detail.</p>
        </div>
        <figure className="hero-image">
          {crop && !images["hero-portrait.jpg"] ? (
            <svg width="100%" height="100%" viewBox={crop + " 268 358"} preserveAspectRatio="xMidYMid slice" role="img" aria-label={collection + " cover"}>
              <image href="/assets/collection-sprite.webp" width="1424" height="636" />
            </svg>
          ) : <img
            {...photo("hero-portrait.jpg", "A woman in an ivory embroidered gown, seated in a softly lit traditional interior")}
            fetchPriority="high"
          />}
        </figure>
      </section>

      <div className="portrait-image-divider" aria-hidden="true" />
      <section className="portrait-image-long" aria-labelledby="portrait-image-title">
        <img {...photo("portrait-feature.jpg", "A portrait in a softly lit traditional interior")} loading="lazy" />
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
          <img {...photo("approach-portrait.jpg", "Portrait in a softly lit traditional interior")} loading="lazy" />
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

      {!collection && (
        <section className="women-editorial" aria-labelledby="women-editorial-title">
          <img
            className="women-editorial__backdrop"
            {...photo("editorial/background.jpg", "")}
            loading="lazy"
          />
          <div className="women-editorial__panels">
            <div className="women-editorial__copy">
              <h2 id="women-editorial-title">
                <span>Grace</span> in daylight
              </h2>
              <p>A magenta sari, silver earrings, and a steady gaze. At Phantom Labs, we use natural light to make portraits that feel distinctly yours.</p>
            </div>
            <figure className="women-editorial__portrait">
              <img
                {...photo("editorial/portrait.jpg", "A woman in a magenta sari and silver earrings stands outdoors")}
                loading="lazy"
              />
            </figure>
          </div>
        </section>
      )}

      <section className="quote-strip" aria-label="Studio motto">
        <blockquote>“Create | Capture | Cherish”</blockquote>
      </section>

      <section className="full-screen-frame" aria-label="Full-screen portrait photograph">
        <img {...photo("closing-portrait.jpg", "Portrait in a softly lit traditional interior")} loading="lazy" />
      </section>

      {!collection && (
        <section className="women-between-poses" aria-labelledby="women-between-poses-title">
          <div className="women-between-poses__copy">
            <h2 id="women-between-poses-title">Room to be <em>yourself</em></h2>
            <p>At Phantom Labs, some of our favorite frames happen between poses. A laugh or a passing glance can say more than a carefully held pose.</p>
          </div>
          <div className="women-between-poses__portrait">
            <img
              {...photo("between-poses/portrait.jpg", "A woman smiling as she brushes her hair back outdoors")}
              loading="lazy"
            />
          </div>
        </section>
      )}
    </main>
  );
}
