"use client";
import { useState } from "react";
import StarReview from "./starReview";

export default function StarReviewWrap() {
  const [stars, setStars] = useState(0);
  return (
    <div>
      <StarReview value={stars} onChange={setStars} />
      {/* <input name="stars" defaultValue={stars} required /> */}
    </div>
  );
}
