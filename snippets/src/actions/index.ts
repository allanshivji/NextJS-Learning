'use server';
import { db } from "@/db";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function editSnippet(id: number, code: string) {
  await db.snippet.update({
    where: { id },
    data: { code }
  })
  revalidatePath(`/snippets/${id}`)
  redirect(`/snippets/${id}`)
}

export async function deleteSnippet(id: number) {
  await db.snippet.delete({
    where: { id }
  })
  revalidatePath('/')
  redirect(`/`)
}

export async function createSnippet(formState: { message: string }, formData: FormData) {
    // This needs to be a server actions

    try {
      // Check users input and make sure it valid
      const title = formData.get('title')
      const code = formData.get('code') 
  
      if (typeof title !== 'string' || title.length < 3) {
        return {
          message: 'Title must be longer!'
        }
      }
      if (typeof code !== 'string' || code.length < 10) {
        return {
          message: 'Code must be longer!'
        }
      }
  
      // Create a record in DB
      await db.snippet.create({
        data: {
          title,
          code
        }
      })

      // throw new Error('Failed to save to DB!!')
      // console.log('snippet',snippet)
    } catch (error: unknown) {
       if (error instanceof Error) {
        return {
          message: error.message
        }
       } else {
        return {
          message: 'Something went wrong!'
        }
       }
    }

    revalidatePath('/')

    // Redirect to home
    redirect('/')
  }