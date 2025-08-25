"use client";
import Link from "next/link";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";


export default function SignIn() {

    const router=useRouter();

    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    async function SignIn_Handler(e:React.FormEvent){
        e.preventDefault();
        try{
            await axios.post('http://localhost:3000/api/auth/signin',{email,password});
            router.push('/dashboard');
        }catch(e){
            console.log("error while tranfering sigin componenet: "+e);
        }
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-300 via-pink-50 to-violet-100 p-6">
      <div className="w-full max-w-md bg-white/70 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-rose-200">
        
        {/* Title */}
        <h1 className="text-4xl font-extrabold text-center text-violet-700 mb-8">
          Welcome Back
        </h1>

        {/* Form */}
        <form className="space-y-6">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-violet-700 mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              onChange={(e)=>{
                setEmail(e.target.value);
              }}
              className="w-full rounded-xl border border-rose-300 bg-white/80 text-gray-800 placeholder-gray-400 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-violet-400 transition"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-violet-700 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              onChange={(e)=>{
                setPassword(e.target.value);
              }}
              className="w-full rounded-xl border border-rose-300 bg-white/80 text-gray-800 placeholder-gray-400 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-violet-400 transition"
            />
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <Link
              href="/forgot-password"
              className="text-sm text-violet-600 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          {/* Sign In Button */}
          <button onClick={(e)=>{
            SignIn_Handler(e)
          }}
            type="submit"
            className="w-full bg-gradient-to-r from-rose-400 via-pink-400 to-violet-500 hover:opacity-90 text-white font-semibold py-3 rounded-xl shadow-lg transition duration-200"
          >
            Sign In
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-600 text-sm mt-6">
          Don’t have an account?{" "}
          <Link href="/signup" className="text-violet-600 font-medium hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
