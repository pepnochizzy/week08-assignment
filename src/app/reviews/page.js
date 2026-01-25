//all review posts
import StarRatingStatic from "@/components/StarRatingStatic";
import { db } from "@/utils/dbConnection";
import Link from "next/link";
import reviewStyles from "../../styles/review.module.css";

export default async function reviewsPage({ searchParams }) {
  const query = await searchParams; //this is for sorting.
  //query database and wrangle data
  const { rows } = await db.query(
    `SELECT id, username, book_title, author, date_started, date_finished, review, stars FROM reviews`,
  );
  console.log(rows);

  //logic for sorting by stars and also by asc/desc
  if (query.sort === "desc") {
    rows.reverse();
  } else if (query.sort === "starsAsc") {
    rows.sort((a, b) => a.stars - b.stars);
  } else if (query.sort === "starsDesc") {
    rows.sort((a, b) => b.stars - a.stars);
  }
  return (
    <main className="mt-22">
      <div className="pl-6">
        <form action={"/reviews"} method="GET">
          <label htmlFor="sort" className="text-[#515151]">
            Sort:{" "}
          </label>
          <select name="sort" className="text-[#515151]">
            <option value={"asc"} className="text-[#515151]">
              Ascending
            </option>
            <option value={"desc"} className="text-[#515151]">
              Descending
            </option>
            <option value={"starsAsc"} className="text-[#515151]">
              Stars ascending
            </option>
            <option value={"starsDesc"} className="text-[#515151]">
              Stars descending
            </option>
          </select>
          <button type="submit" className={reviewStyles.button}>
            Apply
          </button>
        </form>
      </div>
      <div className={reviewStyles.postSection}>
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
      </div>
    </main>
  );
}
