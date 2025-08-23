import { dbConnect } from "@/app/lib/db";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();
    const { displayPhoto, email, hash, name, salt } = body;

    const users = await dbConnect("users");

    const alreadyHave = await users.findOne({ email });
    if (alreadyHave) {
      // Return 400 Bad Request with a message
      return NextResponse.json(
        { message: "User already has an account" },
        { status: 400 }
      );
    }

    await users.insertOne({ displayPhoto, email, hash, name, salt });

    return NextResponse.json(
      { message: "User created successfully" },
      { status: 201 }
    );
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { message: "Something went wrong", error: error.message },
      { status: 500 }
    );
  }
};
