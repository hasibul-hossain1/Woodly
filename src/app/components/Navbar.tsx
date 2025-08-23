import Image from "next/image";
import React from "react";
import ThemeController from "./ThemeController";
import { RxHamburgerMenu } from "react-icons/rx";
import Link from "next/link";
import ActiveLink from "./ActiveLink";
import { auth, signOut } from "../../../auth";
import SignoutButton from "./SignoutButton";

export default async function Navbar() {
  const session=await auth()
  const navItems = (
    <>
      <li>
        <ActiveLink href={'/'}>Home</ActiveLink>
      </li>
      <li>
        <ActiveLink href={'/products'}>Products</ActiveLink>
      </li>
     {session? <li>
        <ActiveLink href={'/dashboard/add-product'}>Add Product</ActiveLink>
      </li>:<> <li>
        <ActiveLink href="/login">Login</ActiveLink>
      </li>
      <li>
        <ActiveLink href='/signup'>signup</ActiveLink>
      </li></>}
     
    </>
  );

  return (
    <div className="navbar bg-base-200 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <RxHamburgerMenu size={25} />
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm text-xl dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {navItems}
          </ul>
        </div>
       <Link href={'/'}><Image src="/icon.webp" height={50} width={160} alt="woodly icon" /></Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu text-xl menu-horizontal px-1">{navItems}</ul>
      </div>
      <div className="navbar-end">
        {!!session && <SignoutButton/>}
        <ThemeController/>
      </div>
    </div>
  );
}
