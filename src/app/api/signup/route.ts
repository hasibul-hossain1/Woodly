import { dbConnect } from "@/app/lib/db";
import { NextRequest, NextResponse } from "next/server";

export const POST=async (req:NextRequest)=>{
    const body=await req.json()
    const {displayPhoto,email,hash,name,salt}=body
    const users=await dbConnect("users")
    await users.insertOne({displayPhoto,email,hash,name,salt})
    return NextResponse.json({message:"User created successfully"})
}