import { useState } from "react";
import "../styles/kids-stories.css";

const stories = [
  { name: "Play", lines: ["A little", "room to", "play."], text: "Give them a few minutes to invent a game. Soon they forget the camera is there.", zoom: 1 },
  { name: "Wonder", lines: ["The world", "at their", "height."], text: "A shadow on the wall can hold their attention for a whole afternoon. We follow their gaze.", zoom: 1.22 },
  { name: "Stillness", lines: ["A pause", "between", "giggles."], text: "Just before the laughter starts again, there’s a moment when everything goes quiet.", zoom: 1.45 },
];

function portrait(index) {
  return "/assets/kids/story-0" + (index + 1) + ".jpg";
}

export default function KidsStories() {
  const [active, setActive] = useState(0);
  const story = stories[active];
  return (
    <section className="kids-stories" aria-label="Childhood in black and white">
      <div className="kids-stories__intro">
        <div className="kids-stories__title">
          <div className="kids-stories__dots">
            {stories.map(({ name }, i) => (
              <button key={name} aria-label={name} aria-pressed={active === i} onClick={() => setActive(i)} />
            ))}
          </div>
          <h2 aria-live="polite">{story.lines[0]}<br />{story.lines[1]}<br /><strong>{story.lines[2]}</strong></h2>
          <p>Childhood in black and white</p>
        </div>
      </div>
      <div className="kids-stories__portrait">
        <img src={portrait(active)} alt={story.name + " — Kids portrait"} loading="lazy" style={{ transform: "scale(" + story.zoom + ")" }} />
      </div>
      <div className="kids-stories__index">
        <h3>Childhood</h3>
        <p>{story.text}</p>
        {stories.map(({ name }, i) => (
          <button key={name} aria-pressed={active === i} onClick={() => setActive(i)}>
            <span><img src={portrait(i)} alt="" loading="lazy" style={{ transform: "scale(" + stories[i].zoom + ")" }} /></span>
            {name}
          </button>
        ))}
        <small>Phantom Labs　 /　 Kids</small>
      </div>
    </section>
  );
}
