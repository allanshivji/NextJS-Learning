'use client';

import { useSession } from "next-auth/react";

export default function Profile() {
  const session = useSession();


  if (session?.data?.user) {
    return <div>FRom clientL user is {JSON.stringify(session.data.user)}</div>
  } 

  return <div>FRom clientL user is NOT signed in</div>
}