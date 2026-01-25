"use client";
import { useState } from "react";
import StarReviewEdit from "./StarReviewEdit";

export default function StarReviewWrapEdit() {
  const [stars, setStars] = useState(0);
  return (
    <div>
      <StarReviewEdit value={stars} onChange={setStars} />
      {/* <input name="stars" defaultValue={stars} required /> */}
    </div>
  );
}
