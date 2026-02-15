"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { addTransaction, deleteTransaction, editTransaction } from "./lib/data";

const transactionSchema = z.object({
  title: z.string().min(1, "Title is required"),
  amount: z.coerce.number().positive("Amount must be positive"),
  category: z.string().min(1, "Category is required"),
  date: z.string().min(1, "Date is required"),
  notes: z.string().optional(),
});

export async function createTransactionAction(formData: FormData) {
  const validatedFields = transactionSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  await addTransaction(validatedFields.data);

  revalidatePath("/dashboard");
  revalidatePath("/transactions");
}

export async function updateTransactionAction(id: string, formData: FormData) {
  const validatedFields = transactionSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  await editTransaction(id, validatedFields.data);

  revalidatePath("/dashboard");
  revalidatePath("/transactions");
}

export async function deleteTransactionAction(id: string) {
  await deleteTransaction(id);
  
  revalidatePath("/dashboard");
  revalidatePath("/transactions");
}
