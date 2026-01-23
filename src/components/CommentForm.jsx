import { db } from "@/utils/dbConnection";
import { revalidatePath } from "next/cache";
import commentStyles from "../styles/commentForm.module.css";

export default function CommentForm({ reviewId }) {
  async function handleSubmit(rawFormData) {
    "use server";
    console.log(rawFormData);
    const formValues = {
      username: rawFormData.get("username"),
      comment: rawFormData.get("comment"),
      review_id: reviewId,
    };
    console.log(formValues);

    //insert into database
    db.query(
      `INSERT INTO reviews_comments (username, comment, review_id) VALUES ($1, $2, $3)`,
      [formValues.username, formValues.comment, formValues.review_id],
    );
    revalidatePath(`/reviews/${reviewId}`);
  }

  return (
    <form action={handleSubmit}>
      <label htmlFor="username" className={commentStyles.label}>
        Username:
      </label>
      <input
        name="username"
        type="text"
        maxLength={50}
        required
        className={commentStyles.input}
      ></input>

      <label htmlFor="comment" className={commentStyles.label}>
        Comment:
      </label>
      <input
        name="comment"
        type="text"
        placeholder="Share some thoughts"
        required
        className={commentStyles.input}
      ></input>

      <button className={commentStyles.button}>Post</button>
    </form>
  );
}
