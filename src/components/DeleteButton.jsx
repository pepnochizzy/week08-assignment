"use client";
import { useState } from "react";
// import DeletePostModal from "./DeletePostModal";
import { Trash2 } from "lucide-react";
import DeletePostModal from "./DeletePostModal";
import styles from "../styles/DeleteButton.module.css";

export default function DeletePostButton({ id }) {
  const [modal, setModal] = useState(false);
  const [clicked, setClick] = useState(false);

  function handleClose() {
    setModal(false);
  }

  return (
    <>
      <button
        onClick={() => setModal(!modal)}
        className={styles.deleteButton}
        onMouseEnter={() => setClick(!clicked)}
        onMouseLeave={() => setClick(!clicked)}
        aria-label="Delete comment"
      >
        <Trash2 color={clicked ? "#d03d3d" : "#515151"} />
      </button>
      {modal && <DeletePostModal id={id} onClose={handleClose} />}
    </>
  );
}
