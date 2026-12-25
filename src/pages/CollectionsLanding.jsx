import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import collectionImages from "../collectionImages.js";
import "../styles/collections-landing.css";

const collections = [
  { title: "WOMEN", className: "woman", href: "/women" },
  { title: "COUPLE", className: "couple", href: "/couple" },
  { title: "KIDS", className: "kids", href: "/kids" },
  { title: "MAN", className: "man", href: "/man" },
  { title: "SHOP", className: "shop", href: "/shop" },
];

export default function CollectionsLanding({ galleryOnly = false }) {
  const mainRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const galleryRef = useRef(null);

  useEffect(() => {
    if (galleryOnly) return;
    const main = mainRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const gallery = galleryRef.current;
    const cards = [...gallery.querySelectorAll(".collection-entry")];
    const context = canvas.getContext("2d");
    const mask = document.createElement("canvas");
    const lettering = mask.getContext("2d");
    const outline = document.createElement("canvas");
    const type = outline.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rows = [];
    let expansion = 0;
    let frame = 0;
    let scrollPending = false;
    let stageHeight = 0;
    let scrollRange = 1;
    let galleryHeight = 0;
    let firstCardHeight = 0;
    let frozenTime = 0;
    let playing = !reduceMotion.matches;
    let wordmarkVisible = true;
    let disposed = false;

    const ease = (value) => {
      const t = Math.max(0, Math.min(1, value));
      return t * t * (3 - 2 * t);
    };

    // Extend the ink outward by contiguous pixel offsets, keeping the inner edges fixed.
    const stretchMask = () => {
      const { width, height } = mask;
      lettering.clearRect(0, 0, width, height);
      lettering.drawImage(outline, 0, 0);
      for (const { y, rowHeight, leftEnd, rightStart } of rows) {
        const reach = Math.round(expansion * Math.max(leftEnd, width - rightStart));
        for (let covered = 0; covered < reach;) {
          const step = Math.min(covered + 1, reach - covered);
          lettering.drawImage(mask, 0, y, leftEnd, rowHeight,
                              -step, y, leftEnd, rowHeight);
          lettering.drawImage(mask, rightStart, y, width - rightStart, rowHeight,
                              rightStart + step, y, width - rightStart, rowHeight);
          covered += step;
        }
      }
    };

    const draw = (time) => {
      const { width, height } = canvas;
      context.globalCompositeOperation = "source-over";
      context.clearRect(0, 0, width, height);
      const offset = width * (0.5 + 0.4 * Math.sin(time / 2300));
      const light = context.createLinearGradient(offset - width / 2, 0, offset + width / 2, height);
      light.addColorStop(0, "#171515");
      light.addColorStop(0.48, "#6b6158");
      light.addColorStop(0.65, "#292422");
      light.addColorStop(1, "#0e0d0d");
      context.fillStyle = light;
      context.fillRect(0, 0, width, height);
      context.globalCompositeOperation = "destination-in";
      context.drawImage(mask, 0, 0);
    };

    const renderScroll = () => {
      if (disposed) return;
      const startOffset = (stageHeight - galleryHeight) / 2 + firstCardHeight;
      const progress = Math.max(0, Math.min(1, window.scrollY / scrollRange));
      const fade = ease(progress / 0.44);
      wordmarkVisible = fade < 1;
      canvas.style.opacity = String(1 - fade);
      const nextExpansion = reduceMotion.matches ? 0 : fade;
      if (nextExpansion !== expansion) {
        expansion = nextExpansion;
        stretchMask();
        if (!playing) draw(frozenTime);
      }
      gallery.setAttribute("aria-hidden", String(reduceMotion.matches ? fade === 0 : progress <= 0.06));
      gallery.style.opacity = String(reduceMotion.matches ? fade : 1);
      cards.forEach((card, index) => {
        const direction = index < 2 ? -1 : 1;
        const entry = reduceMotion.matches ? 1 : ease((progress - [0.06, 0.16, 0.39, 0.49, 0.54][index]) / 0.46);
        card.inert = entry === 0 || (reduceMotion.matches && fade === 0);
        card.style.opacity = String(ease(entry));
        card.style.setProperty("--entry", String(entry));
        card.style.setProperty("--travel", `${direction * startOffset * (1 - entry)}px`);
      });
    };

    const resize = () => {
      if (disposed) return;
      stageHeight = stage.clientHeight;
      scrollRange = Math.max(1, main.clientHeight - stageHeight);
      galleryHeight = gallery.offsetHeight;
      firstCardHeight = cards[0].offsetHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(canvas.clientWidth * scale));
      const height = Math.max(1, Math.round(canvas.clientHeight * scale));
      outline.width = canvas.width = mask.width = width;
      outline.height = canvas.height = mask.height = height;
      const title = "PHANTOM";
      type.font = '100px "Michroma", Arial, sans-serif';
      const targetWidth = Math.min(width * 0.9, 1300 * scale);
      const size = 0.9 * Math.min((targetWidth / type.measureText(title).width) * 100, height / 1.95);
      type.font = `${size}px "Michroma", Arial, sans-serif`;
      const gap = size * 0.14;
      const middle = Math.floor(height / 2);
      rows = [title, "LABS"].map((word, index) => {
        const bounds = type.measureText(word);
        const margin = (width - bounds.width) / 2;
        const baseline = index === 0
          ? middle - gap / 2 - bounds.actualBoundingBoxDescent
          : middle + gap / 2 + bounds.actualBoundingBoxAscent;
        type.fillText(word, margin, baseline);
        return {
          y: index === 0 ? 0 : middle,
          rowHeight: index === 0 ? middle : height - middle,
          leftEnd: Math.round(margin + type.measureText(word[0]).width),
          rightStart: Math.round(width - margin - type.measureText(word.at(-1)).width),
        };
      });
      stretchMask();
      renderScroll();
      draw(playing ? performance.now() : frozenTime);
      if (playing && wordmarkVisible && !frame) frame = requestAnimationFrame(animate);
    };

    const animate = (time) => {
      frame = 0;
      if (scrollPending) {
        scrollPending = false;
        renderScroll();
      }
      frozenTime = time;
      if (!playing || !wordmarkVisible || disposed) return;
      draw(time);
      frame = requestAnimationFrame(animate);
    };

    const scheduleRender = () => {
      scrollPending = true;
      if (!frame) frame = requestAnimationFrame(animate);
    };

    const handleMotionChange = (event) => {
      playing = !event.matches;
      scheduleRender();
    };

    window.addEventListener("scroll", scheduleRender, { passive: true });
    window.addEventListener("resize", scheduleRender);
    reduceMotion.addEventListener("change", handleMotionChange);
    document.fonts.load('400 100px "Michroma"', "PHANTOM LABS").then(resize, resize);
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    observer.observe(main);
    observer.observe(stage);
    observer.observe(gallery);
    scheduleRender();

    return () => {
      disposed = true;
      window.removeEventListener("scroll", scheduleRender);
      window.removeEventListener("resize", scheduleRender);
      reduceMotion.removeEventListener("change", handleMotionChange);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [galleryOnly]);

  return (
    <main className="collections-landing" data-gallery-only={galleryOnly || undefined} id="collections" ref={mainRef} aria-label="Portrait collections">
      <div className="collections-landing__stage" ref={stageRef}>
        <h1 className="collections-landing__sr-only">Phantom Labs</h1>
        {!galleryOnly && <canvas className="collections-landing__wordmark" ref={canvasRef} aria-hidden="true" />}
        <section className="collections-landing__grid" ref={galleryRef} aria-label="Collections" aria-hidden={!galleryOnly}>
          {collections.map((collection) => {
            const image = collection.href === "/shop"
              ? collectionImages.shop["hero-portrait.jpg"]
              : collection.href.slice(1) + "/hero-portrait.jpg";
            const content = <>
              {image ? (
                <img className="collection-entry__image" src={`/assets/${image}`} alt="" />
              ) : (
                <span className="collection-entry__image" aria-hidden="true" />
              )}
              <span className="collection-entry__title">{collection.title}</span>
            </>;
            const className = `collection-entry collection-entry--${collection.className}`;
            return (
              <Link className={className} to={collection.href} key={collection.title}>
                {content}
              </Link>
            );
          })}
        </section>
      </div>
    </main>
  );
}
