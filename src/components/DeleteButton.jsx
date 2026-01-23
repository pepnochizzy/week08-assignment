"use client";
import { useState } from "react";
// import DeletePostModal from "./DeletePostModal";
import { Trash2 } from "lucide-react";
import DeletePostModal from "./DeletePostModal";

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
        className={clicked ? "deleteButtonPressed" : "deleteButton"}
        onMouseEnter={() => setClick(!clicked)}
        onMouseLeave={() => setClick(!clicked)}
      >
        <Trash2 color={clicked ? "#d03d3d" : "#999797"} />
      </button>
      {modal && <DeletePostModal id={id} onClose={handleClose} />}
    </>
  );
}
