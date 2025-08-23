import { dbConnect } from "@/app/lib/db";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (req: NextRequest) => {
  const db = await dbConnect("products");
  const result = await db.find({}).toArray();
  return NextResponse.json(result);
};


export const POST=async (req:NextRequest) => {
    const body=await req.json()
    const db=await dbConnect('products')
    const result= await db.insertOne(body)
    return NextResponse.json(result)
}
