import { db } from "@/utils/dbConnection";
import { revalidatePath } from "next/cache";
import commentStyles from "../styles/commentForm.module.css";
import { redirect } from "next/navigation";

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
    redirect(`/reviews/${reviewId}`);
  }

  return (
    <form action={handleSubmit}>
      <div className={commentStyles.container}>
        <p className="font-bold text-[#a3d2a8] pb-4 text-center">
          Comment Section
        </p>
        <div className="flex pb-4">
          <label htmlFor="username" className={commentStyles.label}>
            Username:
          </label>
          <input
            name="username"
            type="text"
            maxLength={50}
            required
            className={commentStyles.input}
          />
        </div>
        <div className="flex">
          <label htmlFor="comment" className={commentStyles.label}>
            Comment:
          </label>
          <textarea
            name="comment"
            type="text"
            placeholder="Share some thoughts"
            required
            className={commentStyles.textArea}
          />
        </div>

        <button className={commentStyles.button}>Post</button>
      </div>
    </form>
  );
}
