import React, { Suspense } from "react";
import Link from "next/link";
import { 
  Navbar, 
  NavbarBrand, 
  NavbarContent,
  NavbarItem
} from "@nextui-org/react";
// import { auth } from "@/auth";
// import { signIn, signOut } from "@/actions";
import HeaderAuth from "./HeaderAuth";
import SearchInput from "./search-input";

export default async function Header() {
  // const session = await auth()


  return (
    <Navbar className="shadow mb-6">
      <NavbarBrand>
        <Link href={'/'} className="font-bold">Discuss</Link>
      </NavbarBrand>
      <NavbarContent justify="center">
        <NavbarItem>
          <Suspense>
            <SearchInput />
          </Suspense>
        </NavbarItem>
      </NavbarContent>
      <NavbarContent justify="end">
        <HeaderAuth />
      </NavbarContent>
    </Navbar>
  )
}