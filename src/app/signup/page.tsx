"use client";

import { useRef, useState } from "react";
import { toast } from "react-toastify";
import { User } from "../lib/users";
import { saltAndHashPassword } from "../lib/verifyUsers";
import Link from "next/link";
import { signIn, useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Loader from "../components/Loader";


export default function SignUpForm() {
  const [loading, setLoading] = useState(false);
  const formRef=useRef<HTMLFormElement>(null)
  const {status}=useSession()
  if (status === 'loading' || loading) {
    return <Loader/>
  }

  if (status === "authenticated") {
    redirect('/products')
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const photoUrl = formData.get("photoUrl") as string;
    const {hash,salt}=saltAndHashPassword(password)

    const user:User={name,email,displayPhoto:photoUrl,hash,salt}

    try {
      // Example: send POST request to your API route to create user
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong");

      toast.success("Account created successfully!");
      await signIn("credentials",{email,password,redirect:true})
      formRef.current?.reset()
    } catch (error:unknown) {
      if (error instanceof Error) toast.error(error.message)
        else toast.error("Failed to create account")
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="w-full max-w-md p-8 bg-base-100 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">Sign Up</h1>

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text">Name</span>
            </label>
            <input
              name="name"
              type="text"
              placeholder="Enter your name"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Email */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Password */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
              name="password"
              type="text"
              placeholder="Enter your password"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Photo URL */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text">Photo URL</span>
            </label>
            <input
              name="photoUrl"
              type="text"
              placeholder="Enter your photo URL"
              className="input input-bordered w-full"
            />
          </div>

          {/* Submit Button */}
          <div className="form-control mt-4">
            <button type="submit" className="btn btn-primary w-full">
              Sign Up
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link href="/signin" className="link link-primary">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
