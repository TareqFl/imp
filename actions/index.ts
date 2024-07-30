"use server";

import { revalidatePath } from "next/cache";

export async function testMail(formData: FormData) {
  const text = formData.get("text") as string;
  console.log(text);
  setTimeout(() => {}, 1000);
  // revalidatePath("/")
}
