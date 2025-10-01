import { notFound } from "next/navigation";
import { db } from "@/db";

import SnippetEditForm from '@/components/SnippetEditForm'

interface SnippetEditPage {
  params: {
    id: string
  }
}

export default async function SnippetEditPage (props: SnippetEditPage) {

  const { id } = await props.params;
 
  const snippetId = parseInt(id);
  const snippet = await db.snippet.findFirst({
    where: { id: snippetId },
  });

    if (!snippet) {
      notFound()
    }


  return <div>
    <SnippetEditForm 
      snippet={snippet}
    />
  </div>
}