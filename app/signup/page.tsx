"use client";
import Link from "next/link";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function SignUp() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const router=useRouter();

    async function SignUp_handler(e:React.FormEvent) {
        e.preventDefault();
        try {
            await axios.post('http://localhost:3000/api/auth/signup', { name, email, password });
            router.push('/signin')
        }catch(e){
            console.log("error while signing up")
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-300 via-pink-50 to-violet-100 p-6">
            <div className="w-full max-w-md bg-white/70 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-rose-200">

                {/* Title */}
                <h1 className="text-4xl font-extrabold text-center text-violet-700 mb-8">
                    Create your account
                </h1>

                {/* Form */}
                <form className="space-y-6">
                    {/* Full Name */}
                    <div>
                        <label className="block text-sm font-medium text-violet-700 mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            onChange={(e) => {
                                setName(e.target.value);
                            }}
                            className="w-full rounded-xl border border-rose-300 bg-white/80 text-gray-800 placeholder-gray-400 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-violet-400 transition"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-violet-700 mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="you@example.com"
                            onChange={(e) => {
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
                            onChange={(e) => {
                                setPassword(e.target.value)
                            }}
                            className="w-full rounded-xl border border-rose-300 bg-white/80 text-gray-800 placeholder-gray-400 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-violet-400 transition"
                        />
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-sm font-medium text-violet-700 mb-2">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full rounded-xl border border-rose-300 bg-white/80 text-gray-800 placeholder-gray-400 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-violet-400 transition"
                        />
                    </div>

                    {/* Sign Up Button */}
                    <button
                        type="submit"
                        onClick={(e) => SignUp_handler(e)}
                        className="w-full bg-gradient-to-r from-rose-400 via-pink-400 to-violet-500 hover:opacity-90 text-white font-semibold py-3 rounded-xl shadow-lg transition duration-200"
                    >
                        Sign Up
                    </button>
                </form>

                {/* Footer */}
                <p className="text-center text-gray-600 text-sm mt-6">
                    Already have an account?{" "}
                    <Link href="/signin" className="text-violet-600 font-medium hover:underline">
                        Log in
                    </Link>
                </p>
            </div>
        </div>
    );
}
