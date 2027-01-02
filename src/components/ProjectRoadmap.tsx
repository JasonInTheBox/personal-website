"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRightIcon } from "@/components/Icons";
import type { RoadmapSlide } from "@/data/projects";

/** Renders **marked** words in bold. */
function Highlighted({ text }: { text: string }) {
  return text.split("**").map((part, index) => (index % 2 ? <strong key={index}>{part}</strong> : part));
}

export function ProjectRoadmap({ slides }: { slides: RoadmapSlide[] }) {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(settleTimer.current), []);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track || index < 0 || index >= slides.length) return;
    setActive(index);
    track.scrollTo({ left: index * track.clientWidth });
  };

  // Swiping scrolls the track itself, so read the slide once it settles, not while it passes others.
  const handleScroll = () => {
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      const track = trackRef.current;
      if (track) setActive(Math.round(track.scrollLeft / track.clientWidth));
    }, 120);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    goTo(active + (event.key === "ArrowRight" ? 1 : -1));
  };

  return (
    <div className="roadmap" role="group" aria-roledescription="carousel" aria-label="Project roadmap" onKeyDown={handleKeyDown}>
      <div className="roadmap-controls">
        <ol className="roadmap-nav">
          {slides.map((slide, index) => (
            <li key={slide.label}>
              <button type="button" aria-current={index === active ? "step" : undefined} onClick={() => goTo(index)}>
                {slide.label}
              </button>
            </li>
          ))}
        </ol>
        <div className="roadmap-arrows">
          {/* aria-disabled keeps keyboard focus on the button at either end. */}
          <button type="button" aria-label="Previous slide" aria-disabled={active === 0} onClick={() => goTo(active - 1)}>
            <ArrowRightIcon />
          </button>
          <span aria-live="polite" aria-atomic="true">
            <span className="visually-hidden">Slide </span>
            {active + 1} / {slides.length}
            <span className="visually-hidden">: {slides[active].title}</span>
          </span>
          <button
            type="button"
            aria-label="Next slide"
            aria-disabled={active === slides.length - 1}
            onClick={() => goTo(active + 1)}
          >
            <ArrowRightIcon />
          </button>
        </div>
      </div>

      <div className="roadmap-track" ref={trackRef} onScroll={handleScroll} tabIndex={0} role="group" aria-label="Slides">
        {slides.map((slide, index) => (
          <article className="roadmap-slide" data-active={index === active} key={slide.label}>
            <h3>{slide.title}</h3>
            {slide.text ? (
              <p className="case-lead-copy">
                <Highlighted text={slide.text} />
              </p>
            ) : null}
            {slide.steps ? (
              <ol className="roadmap-steps">
                {slide.steps.map((step) => (
                  <li key={step}>
                    <Highlighted text={step} />
                  </li>
                ))}
              </ol>
            ) : null}
            {slide.struggles?.map((item) => (
              <dl className="roadmap-struggle" key={item.struggled}>
                <div>
                  <dt>Struggled with</dt>
                  <dd>
                    <Highlighted text={item.struggled} />
                  </dd>
                </div>
                <div>
                  <dt>Fixed</dt>
                  <dd>
                    <Highlighted text={item.fixed} />
                  </dd>
                </div>
                <div>
                  <dt>Learned</dt>
                  <dd>
                    <Highlighted text={item.learned} />
                  </dd>
                </div>
              </dl>
            ))}
          </article>
        ))}
      </div>
    </div>
  );
}
