//all review posts
import StarRatingStatic from "@/components/StarRatingStatic";
import { db } from "@/utils/dbConnection";
import Link from "next/link";
import reviewStyles from "../../styles/review.module.css";

export default async function reviewsPage() {
  //query database and wrangle data
  const { rows } = await db.query(
    `SELECT id, username, book_title, author, date_started, date_finished, review, stars FROM reviews`,
  );
  console.log(rows);
  return (
    <main className={reviewStyles.postSection}>
      <h1 className="text-center">Reviews</h1>
      {rows.map((reviews) => {
        return (
          <Link
            key={reviews.id}
            className={reviewStyles.reviewDiv}
            href={`/reviews/${reviews.id}`}
          >
            <h1 className={reviewStyles.titleAndAuthor}>
              {reviews.book_title} by {reviews.author}
            </h1>
            <div className={reviewStyles.reviewInfo}>
              <div id="reviewsDates">
                <p>
                  {reviews.date_started.toISOString().split("T")[0]} -
                  {reviews.date_finished.toISOString().split("T")[0]}
                </p>
              </div>
              <p>{reviews.review}</p>
            </div>
            <div className={reviewStyles.starDiv}>
              <StarRatingStatic rating={reviews.stars} />
            </div>
          </Link>
        );
      })}
    </main>
  );
}
