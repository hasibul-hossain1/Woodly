import { redirect } from "next/navigation";
import { auth, signIn } from "../../../auth";
import { AuthError } from "next-auth";
import Link from "next/link";
import GoogleLogin from "./GoogleLogin";



export default async function SignIn() {
  const session = await auth();
  if (session) redirect("/products");

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">Sign In</h1>
       <GoogleLogin/>
        <form
          action={async (formData) => {
            "use server";
            const email = formData.get("email") as string;
            const password = formData.get("password") as string;
            try {
              await signIn("credentials", { email, password, redirect:true });
            } catch (error) {
              if (error instanceof AuthError)
                throw error;
            }
          }}
          className="space-y-4"
        >
          {/* Email Input */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="input input-bordered w-full"
              required
            />
          </div>

          {/* Password Input */}
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              className="input input-bordered w-full"
              required
            />
            <label className="label">
              <a href="#" className="label-text-alt link link-hover">
                Forgot password?
              </a>
            </label>
          </div>

          {/* Sign In Button */}
          <div className="form-control mt-4">
            <button type="submit" className="btn btn-primary w-full">
              Sign In
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Don’t have an account?{" "}
          <Link href='/signup' className="link link-primary">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
