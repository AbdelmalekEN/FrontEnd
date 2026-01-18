"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black-100">
      <h1 className="text-4xl font-bold mb-4  text-red-500">TestHome</h1>
      <Link href="/auth">
        <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          Sign In / Sign Up
        </button>
      </Link>
    </div>
  );
}
