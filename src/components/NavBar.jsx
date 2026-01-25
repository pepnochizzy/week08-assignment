import Link from "next/link";
import { SquarePlus, Notebook, House } from "lucide-react";
import headerStyles from "../styles/NavBar.module.css";

export default function NavBar() {
  return (
    <header className={headerStyles.header}>
      <nav className={headerStyles.nav}>
        <div className={headerStyles.logo}>
          <Link href={"/"}>RePaged</Link>
        </div>
        <div className={headerStyles.flexContainer}>
          <div className={headerStyles.link}>
            <Link href={"/"}>
              <House className="justify-self-center" color="#8bb38f" />
              Home
            </Link>
          </div>
          <div className={headerStyles.link}>
            <Link href={"/reviews"}>
              <Notebook className="justify-self-center" color="#8bb38f" />
              <p className="mb-4">Reviews</p>
            </Link>
          </div>
          <div className={headerStyles.link}>
            <Link href={"/newReview"}>
              <SquarePlus className="justify-self-center" color="#8bb38f" />
              <p className="text-nowrap">New Review</p>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
