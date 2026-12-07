"use client";

import { useState } from "react";
import { Glyph } from "./glyph";

/**
 * Illustrative request shown in the hero margin so a visitor can feel the core loop
 * (someone shares anonymously, others pray) before installing. It is labelled as an
 * example on the page and is not a real user's post.
 */
const exampleRequest = {
  text: "For my mom’s surgery on Thursday: steady hands for her doctors, and peace for her tonight.",
  praying: 14
};

export function PrayerSlip() {
  const [prayed, setPrayed] = useState(false);
  const count = exampleRequest.praying + (prayed ? 1 : 0);

  return (
    <figure className="slip">
      <figcaption className="slip-label"><Glyph name="lock" />Example request · anonymous</figcaption>
      <blockquote className="slip-text"><p>{exampleRequest.text}</p></blockquote>
      <div className="slip-foot">
        <span className="slip-count"><span key={count} className="slip-number">{count}</span> praying</span>
        <button type="button" className="slip-button" aria-pressed={prayed} onClick={() => setPrayed((value) => !value)}>
          {prayed && <span className="slip-spark" aria-hidden="true"><Glyph name="star" /></span>}
          <Glyph name={prayed ? "check" : "heart"} />
          {prayed ? "Prayed" : "Pray"}
        </button>
      </div>
      <p className="visually-hidden" aria-live="polite">{prayed ? `Thank you. You’re one of ${count} praying for this request.` : ""}</p>
    </figure>
  );
}
