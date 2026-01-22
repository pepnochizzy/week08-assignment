//render individual reviews AND their comments :D
//I need individual post content and a form for submitting comments
//PLUS render list of all comments connected to this post
//add a delete button to all comments (might not be an actual button element, think abt using a link)
import { db } from "@/utils/dbConnection";

export default async function reviewsId({ params }) {
  const { reviewsId } = await params;
  const query = await db.query(
    `SELECT username, book_title, author, date_started, date_finished, review, stars FROM reviews WHERE id = $1`,
    [reviewsId],
  );
  console.log(query);

  const data = query.rows[0];
  return (
    <main>
      <div key={data.id} className="reviewDiv flex flex-col">
        <div className="flex flex-col">
          <h1>
            {data.book_title} by {data.author}
          </h1>
          <div id="reviewInfo">
            <div id="reviewsDates">
              <p>
                {data.date_started.toISOString().split("T")[0]} -
                {data.date_finished.toISOString().split("T")[0]}
              </p>
            </div>
            <p>{data.review}</p>
          </div>
          <div id="reviewButtons">
            <p>{data.stars}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
