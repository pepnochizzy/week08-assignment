import { db } from "@/utils/dbConnection";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import commentStyles from "../../../../styles/commentForm.module.css";

export default async function commentsId({ params }) {
  const { reviewId, commentsId } = await params;
  console.log(commentsId);
  const query = await db.query(
    `SELECT review_id, username, comment FROM reviews_comments WHERE id = $1`,
    [commentsId],
  );
  console.log(query);
  const data = query.rows[0];
  console.log(data);
  async function handleSubmit(rawFormData) {
    "use server";
    const formValues = {
      username: rawFormData.get("username"),
      comment: rawFormData.get("comment"),
    };

    db.query(
      `UPDATE reviews_comments SET username = COALESCE($1, username), comment = COALESCE($2, comment) WHERE id = $3`,
      [formValues.username, formValues.comment, commentsId],
    );

    revalidatePath(`/reviews/${reviewId}`);
    redirect(`/reviews/${reviewId}`);
  }
  return (
    <form action={handleSubmit} className="mt-30">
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
            className={commentStyles.input}
            defaultValue={`${data.username}`}
          />
        </div>
        <div className="flex">
          <label htmlFor="comment" className={commentStyles.label}>
            Comment:
          </label>
          <textarea
            name="comment"
            type="text"
            defaultValue={`${data.comment}`}
            className={commentStyles.textArea}
          />
        </div>

        <button className={commentStyles.button}>Post</button>
      </div>
    </form>
  );
}
