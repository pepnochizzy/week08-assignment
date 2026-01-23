"use server";
import { db } from "@/utils/dbConnection";
import { revalidatePath } from "next/cache";

export async function DeleteAction(id, { reviewId }) {
  console.log(id);
  await db.query(`DELETE FROM reviews_comments WHERE id = $1`, [id]);
  revalidatePath(`/reviews/${reviewId}`);
}
