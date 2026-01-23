import { Star } from "lucide-react";
import starStyles from "../styles/star.module.css";

export default function StarRatingStatic({ rating }) {
  return (
    <div className={starStyles.starContainer} id="starReviewContainer">
      {[...Array(5)].map((star, index) => {
        const starValue = index + 1;
        return (
          <Star
            key={index}
            fill={starValue <= rating ? "#a3d2a8" : "#999797"}
            color={starValue <= rating ? "#a3d2a8" : "#999797"}
          />
        );
      })}
    </div>
  );
}
