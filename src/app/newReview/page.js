import StarReviewWrap from "@/components/starReviewWrap";
import { db } from "@/utils/dbConnection";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import reviewStyles from "../../styles/newReview.module.css";

export default function newReview() {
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
    db.query(
      `INSERT INTO reviews (username, book_title, author, date_started, date_finished, review, stars) VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [
        formValues.username,
        formValues.bookTitle,
        formValues.author,
        formValues.dateStarted,
        formValues.dateFinished,
        formValues.review,
        formValues.stars,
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
            placeholder="username"
            maxLength={255}
            required
            className={reviewStyles.input}
          />
        </div>
        <div className={reviewStyles.inputDiv}>
          <label htmlFor="bookTitle" className="hidden"></label>
          <input
            type="text"
            name="bookTitle"
            placeholder="Book title"
            maxLength={255}
            required
            className={reviewStyles.input}
          />
        </div>
        <div className={reviewStyles.inputDiv}>
          <label htmlFor="author" className="hidden"></label>
          <input
            type="text"
            name="author"
            placeholder="Author"
            maxLength={255}
            required
            className={reviewStyles.input}
          />
        </div>
        <div className={reviewStyles.dates}>
          <label htmlFor="dateStarted">Date started: </label>
          <input
            type="date"
            name="dateStarted"
            required
            className={reviewStyles.datesInput}
          />
        </div>
        <div className={reviewStyles.dates}>
          <label htmlFor="dateFinished">Date finished: </label>
          <input
            type="date"
            name="dateFinished"
            required
            className={reviewStyles.datesInput}
          />
        </div>
        <div className={reviewStyles.inputDiv}>
          <label htmlFor="review" className="hidden"></label>
          <textarea
            type="text"
            name="review"
            placeholder="Review"
            required
            className={reviewStyles.input}
          />
        </div>
        <div className={reviewStyles.stars}>
          <StarReviewWrap />
        </div>
        <button className={reviewStyles.buttonPost}>Post</button>
      </form>
    </div>
  );
}
