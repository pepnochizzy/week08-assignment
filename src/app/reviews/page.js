//all review posts
import { db } from "@/utils/dbConnection";
import Link from "next/link";

export default async function reviewsPage() {
  //query database and wrangle data
  const { rows } = await db.query(
    `SELECT id, username, book_title, author, date_started, date_finished, review, stars FROM reviews`,
  );
  console.log(rows);
  return (
    <main>
      <h1>Reviews</h1>
      {rows.map((reviews) => {
        return (
          <Link
            key={reviews.id}
            className="reviewDiv flex flex-col"
            href={`/reviews/${reviews.id}`}
          >
            <div className="flex flex-col">
              <h1>
                {reviews.book_title} by {reviews.author}
              </h1>
              <div id="reviewInfo">
                <div id="reviewsDates">
                  <p>
                    {reviews.date_started.toISOString().split("T")[0]} -
                    {reviews.date_finished.toISOString().split("T")[0]}
                  </p>
                </div>
                <p>{reviews.review}</p>
              </div>
              <div id="reviewButtons">
                <p>{reviews.stars}</p>
              </div>
            </div>
          </Link>
        );
      })}
    </main>
  );
}
