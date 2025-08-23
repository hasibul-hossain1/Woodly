import { authOptions } from "@/app/lib/authOptions";
import NextAuth from "next-auth";

export const {handlers,signIn,signOut,auth}=NextAuth(authOptions)