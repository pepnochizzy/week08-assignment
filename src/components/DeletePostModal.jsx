"use client";
import { DeleteAction } from "@/actions/DeleteAction";
import { useEffect, useRef } from "react";
import modalStyles from "../styles/Modal.module.css";

export default function DeletePostModal({ id, onClose, reviewId }) {
  const dialogRef = useRef(null);
  function handleClose() {
    onClose();
  }

  async function handleClick() {
    try {
      await DeleteAction(id, (reviewId = { reviewId }));
      onClose();
    } catch (error) {
      console.error("Failed to delete comment", error);
    }
  }

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);
  return (
    <dialog ref={dialogRef} id="deleteDialog" className={modalStyles.dialog}>
      <div
        id="deleteDialogContainer"
        className="flex flex-col  place-content-between text-center text-2xl font-bold text-[#515151] p-10"
      >
        <p>
          Are you sure you wish to
          <span className="text-[#D03D3D]"> delete</span> this post?
        </p>
        <div className="flex flex-row  place-content-around pt-4 pl-15 pr-15">
          <button onClick={handleClick} className={modalStyles.deleteButton}>
            delete
          </button>

          <button onClick={handleClose} className={modalStyles.closeButton}>
            Go back
          </button>
        </div>
      </div>
    </dialog>
  );
}
