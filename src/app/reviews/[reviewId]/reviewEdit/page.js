import { db } from "@/utils/dbConnection";
import reviewStyles from "../../../../styles/newReview.module.css";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import StarReviewWrapEdit from "@/components/starWrapEdit";

export default async function reviewEdit({ params }) {
  const { reviewId } = await params;
  const query = await db.query(
    `SELECT username, book_title, author, date_started, date_finished, review, stars FROM reviews WHERE id = $1`,
    [reviewId],
  );
  const data = query.rows[0];

  async function handleSubmit(rawFormData) {
    "use server";
    const formValues = {
      username: rawFormData.get("username"),
      bookTitle: rawFormData.get("bookTitle"),
      author: rawFormData.get("author"),
      dateStarted: rawFormData.get("dateStarted"),
      dateFinished: rawFormData.get("dateFinished"),
      review: rawFormData.get("review"),
      stars: rawFormData.get("stars"),
    };
    await db.query(
      `UPDATE reviews 
      SET 
      username = COALESCE($1, username),
       book_title = COALESCE($2, book_title),
        author= COALESCE($3, author),
        date_started= COALESCE($4, date_started),
        date_finished= COALESCE($5, date_finished),
        review= COALESCE($6, review),
        stars= COALESCE($7, stars)
        WHERE id = $8`,
      [
        formValues.username,
        formValues.bookTitle,
        formValues.author,
        formValues.dateStarted,
        formValues.dateFinished,
        formValues.review,
        formValues.stars,
        reviewId,
      ],
    );
    revalidatePath("/reviews");
    redirect("/reviews");
  }

  return (
    <div className={reviewStyles.container}>
      <form action={handleSubmit} className={reviewStyles.form}>
        <h1 className="text-2xl font-bold text-[#a3d2a8] pb-2">New Review</h1>
        <div className={reviewStyles.inputDiv}>
          <label htmlFor="username" className="hidden"></label>
          <input
            type="text"
            name="username"
            defaultValue={data.username}
            maxLength={255}
            className={reviewStyles.input}
          />
        </div>
        <div className={reviewStyles.inputDiv}>
          <label htmlFor="bookTitle" className="hidden"></label>
          <input
            type="text"
            name="bookTitle"
            defaultValue={data.book_title}
            maxLength={255}
            className={reviewStyles.input}
          />
        </div>
        <div className={reviewStyles.inputDiv}>
          <label htmlFor="author" className="hidden"></label>
          <input
            type="text"
            name="author"
            defaultValue={data.author}
            maxLength={255}
            className={reviewStyles.input}
          />
        </div>
        <div className={reviewStyles.dates}>
          <label htmlFor="dateStarted">Date started: </label>
          <input
            type="date"
            name="dateStarted"
            className={reviewStyles.datesInput}
          />
        </div>
        <div className={reviewStyles.dates}>
          <label htmlFor="dateFinished">Date finished: </label>
          <input
            type="date"
            name="dateFinished"
            className={reviewStyles.datesInput}
          />
        </div>
        <div className={reviewStyles.inputDiv}>
          <label htmlFor="review" className="hidden"></label>
          <textarea
            type="text"
            name="review"
            placeholder="Review"
            defaultValue={data.review}
            className={reviewStyles.input}
          />
        </div>
        <div className={reviewStyles.stars}>
          <StarReviewWrapEdit />
        </div>
        <button className={reviewStyles.buttonPost}>Post</button>
      </form>
    </div>
  );
}
