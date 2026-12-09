import { useEffect, useState } from "react";

const CORNER = 44; // radius of the rope's rounded bends at each U-turn
const STEPS_PER_CORNER = 7; // short straight pieces used to draw each bend

/** Points along a quarter circle from `start` angle to `end` angle (radians) around `centre`. */
const arc = (centre, start, end) =>
  Array.from({ length: STEPS_PER_CORNER }, (_, index) => {
    const t = start + ((end - start) * (index + 1)) / STEPS_PER_CORNER;
    return { x: centre.x + CORNER * Math.cos(t), y: centre.y + CORNER * Math.sin(t) };
  });

/**
 * Lays the site's twisted sisal rope along "How I design" as a winding trail:
 * left to right along the first row, round a bend, then right to left along the
 * next, finishing in a cowrie tassel. Cowries are tied between steps and at each
 * bend. Positions are measured from the rendered step circles, so the trail
 * follows the layout at any width.
 */
export default function JourneyRope({ containerRef }) {
  const [trail, setTrail] = useState({ pieces: [], cowries: [], end: null });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const measure = () => {
      // offset* ignores transforms, so the reveal animation can't skew the rope.
      const centres = [...container.querySelectorAll(".thread__step > .thread__art")].map((art) => {
        let x = art.offsetWidth / 2;
        let y = art.offsetHeight / 2;
        let node = art;
        while (node && node !== container) {
          x += node.offsetLeft;
          y += node.offsetTop;
          node = node.offsetParent;
        }
        return { x, y };
      });
      if (centres.length < 2) return;

      const column = Math.abs(centres[1].x - centres[0].x);
      const reach = column / 2 + 8; // how far past the outer step the bend swings
      const points = [centres[0]];
      const cowries = [];

      for (let index = 1; index < centres.length; index += 1) {
        const from = centres[index - 1];
        const to = centres[index];
        if (Math.abs(to.y - from.y) < 4) {
          cowries.push({ x: (from.x + to.x) / 2, y: from.y });
          points.push(to);
          continue;
        }
        // Row change: swing out past the outer step, drop down, swing back in.
        const side = from.x > container.offsetWidth / 2 ? 1 : -1;
        const edge = from.x + side * reach;
        const top = { x: edge - side * CORNER, y: from.y + CORNER };
        const bottom = { x: edge - side * CORNER, y: to.y - CORNER };
        points.push({ x: edge - side * CORNER, y: from.y });
        points.push(...arc(top, -Math.PI / 2, side > 0 ? 0 : -Math.PI));
        points.push(...arc(bottom, side > 0 ? 0 : Math.PI, Math.PI / 2));
        points.push(to);
        cowries.push({ x: edge, y: (from.y + to.y) / 2 });
      }

      // Trail on past the last step to a tassel of cowries.
      const last = centres[centres.length - 1];
      const before = centres[centres.length - 2];
      const direction = Math.sign(last.x - before.x) || -1;
      const end = { x: last.x + direction * column * 0.6, y: last.y };
      points.push(end);

      const pieces = [];
      for (let index = 1; index < points.length; index += 1) {
        const from = points[index - 1];
        const to = points[index];
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        pieces.push({
          x: from.x,
          y: from.y,
          length: Math.hypot(dx, dy) + 1,
          angle: (Math.atan2(dy, dx) * 180) / Math.PI,
        });
      }
      setTrail({ pieces, cowries, end });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef]);

  return (
    <div className="journey__rope" aria-hidden="true">
      {trail.pieces.map((piece, index) => (
        <span
          key={`rope-${index}`}
          className="journey__strand"
          style={{
            left: piece.x,
            top: piece.y,
            width: piece.length,
            transform: `translateY(-50%) rotate(${piece.angle}deg)`,
          }}
        />
      ))}
      {trail.cowries.map((cowrie, index) => (
        <img
          key={`cowrie-${index}`}
          className="journey__cowrie"
          src="/art/cowries.svg"
          alt=""
          style={{ left: cowrie.x, top: cowrie.y, "--turn": index % 2 ? "0deg" : "36deg" }}
        />
      ))}
      {trail.end && (
        <img
          className="journey__cowrie journey__cowrie--end"
          src="/art/cowries.svg"
          alt=""
          style={{ left: trail.end.x, top: trail.end.y }}
        />
      )}
    </div>
  );
}
