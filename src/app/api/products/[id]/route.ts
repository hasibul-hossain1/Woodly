import { dbConnect } from "@/app/lib/db";
import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _req: NextRequest,
  context: { params:Promise<{ id: string } >}
) {
  const { id } =await context.params;
  const db = await dbConnect("products");
  const result = await db.findOne({ _id: new ObjectId(id) });

  return NextResponse.json(result);
}
