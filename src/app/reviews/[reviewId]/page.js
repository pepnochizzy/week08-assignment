//render individual reviews AND their comments :D
//I need individual post content and a form for submitting comments
//PLUS render list of all comments connected to this post
//add a delete button to all comments (might not be an actual button element, think abt using a link)
import StarRatingStatic from "@/components/StarRatingStatic";
import { db } from "@/utils/dbConnection";
import reviewStyles from "../../../styles/reviewId.module.css";
import CommentForm from "@/components/CommentForm";
import DeletePostButton from "@/components/DeleteButton";
import Link from "next/link";
import { Pencil } from "lucide-react";

export default async function reviewsId({ params }) {
  const { reviewId } = await params;
  const query = await db.query(
    `SELECT username, book_title, author, date_started, date_finished, review, stars FROM reviews WHERE id = $1`,
    [reviewId],
  );
  const { rows } = await db.query(
    `SELECT id, username, comment FROM reviews_comments WHERE review_id = $1`,
    [reviewId],
  );

  console.log(rows);
  const data = query.rows[0];
  return (
    <main className={reviewStyles.main}>
      <div key={data.id} className={reviewStyles.reviewDiv}>
        <h1 className={reviewStyles.titleAndAuthor}>
          {data.book_title} by {data.author}
        </h1>
        <div className={reviewStyles.reviewInfo}>
          <div id="reviewsDates">
            <p>
              {data.date_started.toISOString().split("T")[0]} -
              {data.date_finished.toISOString().split("T")[0]}
            </p>
          </div>
          <p>{data.review}</p>
        </div>
        <div id="reviewButtons">
          <StarRatingStatic rating={data.stars} />
        </div>

        <div className={reviewStyles.commentForm}>
          <CommentForm reviewId={reviewId} />
        </div>
        {rows.map((comments) => {
          return (
            <div className={reviewStyles.commentDiv} key={comments.id}>
              <div className="flex place-content-between pr-5">
                <p className="font-semibold text-[#515151]">
                  {comments.username}
                </p>
                <div className="flex flex-row">
                  <Link
                    href={`/reviews/${reviewId}/${comments.id}`}
                    className={reviewStyles.editButton}
                  >
                    <Pencil />
                  </Link>
                  <DeletePostButton id={comments.id} reviewId={reviewId} />
                </div>
              </div>
              <p>{comments.comment}</p>
            </div>
          );
        })}
      </div>
    </main>
  );
}
