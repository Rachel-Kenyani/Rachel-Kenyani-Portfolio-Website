import { useState } from "react";

/**
 * Testimonials as a stacked deck: the active card in front, the rest fanned
 * behind it. Arrows, dots and the keyboard's left and right keys move the deck.
 */
export default function TestimonialDeck({ items }) {
  const [active, setActive] = useState(0);
  const count = items.length;
  const go = (step) => setActive((current) => (current + step + count) % count);

  return (
    <div
      className="deck"
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") go(-1);
        if (event.key === "ArrowRight") go(1);
      }}
    >
      <div className="deck__stage">
        {items.map((item, index) => {
          const depth = (index - active + count) % count;
          const [, company] = item.role.split(", ");
          return (
            <figure
              key={item.name}
              className="deck__card"
              data-depth={Math.min(depth, 3)}
              aria-hidden={depth !== 0}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
            >
              <figcaption className="deck__head">
                <img
                  className="deck__photo"
                  src={item.photo}
                  alt=""
                  width="120"
                  height="120"
                />
                <span className="deck__who">
                  <b>{item.name}</b>
                  <span>{item.role.split(", ")[0]}</span>
                </span>
                {item.logo ? (
                  <img
                    className="deck__logo"
                    src={item.logo}
                    alt={company}
                    loading="lazy"
                  />
                ) : (
                  company && <span className="deck__company">{company}</span>
                )}
              </figcaption>
              <span className="deck__mark" aria-hidden="true">
                “
              </span>
              <blockquote className="deck__quote">{item.quote}</blockquote>
            </figure>
          );
        })}
      </div>

      <button
        type="button"
        className="deck__arrow deck__arrow--prev"
        onClick={() => go(-1)}
        aria-label="Previous testimonial"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button
        type="button"
        className="deck__arrow deck__arrow--next"
        onClick={() => go(1)}
        aria-label="Next testimonial"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="deck__dots">
        {items.map((item, index) => (
          <button
            key={item.name}
            type="button"
            className="deck__dot"
            aria-current={index === active}
            aria-label={`Show testimonial from ${item.name}`}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
      <p className="visually-hidden" aria-live="polite">
        {`Testimonial ${active + 1} of ${count}, from ${items[active].name}`}
      </p>
    </div>
  );
}
