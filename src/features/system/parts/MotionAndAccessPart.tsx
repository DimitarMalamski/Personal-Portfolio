import Part, { link } from "../Part";

/** N.9. Motion and access. */
export default function MotionAndAccessPart() {
  return (
    <Part id="motion" number="N.9" title="Motion and access">
      <p>
        Content never waits for an animation. With reduced motion
        switched on, nothing moves; without JavaScript, everything
        shows in its final state. Every control works with a
        keyboard, and the focus ring is the red margin pen.
      </p>
      <p>
        <a href="#main" className={link}>
          Focus me with the Tab key
        </a>{" "}
        to see the focus ring.
      </p>
    </Part>
  );
}
