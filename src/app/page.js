import StarRatingStatic from "@/components/StarRatingStatic";
import { db } from "@/utils/dbConnection";
import homeStyles from "../styles/homePage.module.css";

export default async function Home() {
  const { rows } = await db.query(`SELECT * FROM top_rated_books`);
  console.log(rows);

  return (
    <>
      <main className={homeStyles.homePageSection}>
        <div className={homeStyles.titleContainer} id="homePageContainer">
          <h1 className={homeStyles.text}>
            Welcome
            <br />
            to <br />
            <span id="titleSpan" className={homeStyles.span}>
              RePaged
            </span>
          </h1>
          <h2 className="italic text-2xl text-[#515151] pt-8 font-medium">
            A library of literary reviews
          </h2>
        </div>
        <div>
          <p className={homeStyles.p}>
            Our top rated books according to you, our
            <span className="text-[#a3d2a8]"> experts</span>:
          </p>
          {rows.map((topReviews, index) => {
            return (
              <div key={index} className={homeStyles.container}>
                <h3>
                  {topReviews.book_title}
                  <span className="text-[#56835a] font-extrabold">-</span>{" "}
                  {topReviews.author}
                </h3>
                <div className="justify-items-center pt-4">
                  <StarRatingStatic rating={topReviews.average_rated} />
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </>
  );
}
