import { dbConnect } from "@/app/lib/db";
import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (req: NextRequest,{params}:{params:{id:string}}) => {
const id=new ObjectId(params.id)
  const db = await dbConnect("products");
  const result = await db.findOne({_id:id})
  return NextResponse.json(result);
};