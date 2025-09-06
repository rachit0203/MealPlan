"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SignedIn, SignedOut, SignOutButton, useUser } from "@clerk/nextjs";

export default function NavBar() {
  const { isLoaded, isSignedIn, user } = useUser();

  if (!isLoaded) {
    return <p> Loading ... </p>;
  }

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items center justify-between">
        <Link href="/">
          <Image
            className="text-xl font-bold text-emerald-700 cursor-pointer"
            src="/logo.jpg"
            alt="Logo"
            width={60}
            height={60}
          />
        </Link>

        <div className="flex items-center space-x-6">
          <SignedIn>
            <Link
              href="/mealplan"
              className="text-gray-700 hover:text-emerald-500 transition-colors"
            >
              Meal Plan
            </Link>
            {user?.imageUrl ? (
              <Link
                href="/profile"
                className="text-gray-700 hover:text-emerald-500 transition-colors"
              >
                <Image
                  src={user.imageUrl}
                  alt="Proifile Picture"
                  height={40}
                  width={40}
                />
              </Link>
            ) : (
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
            )}

            <SignOutButton>
              <button className="ml-4 px-4 py-2 bg-emerald-500 text-white rounded hover:bg-emerald-500 cursor-pointer transition">
                Sign Out
              </button>
            </SignOutButton>
          </SignedIn>

          <SignedOut>
            <Link
              href="/"
              className="text-gray-700 hover:text-emerald-500 transition-colors"
            >
              Home
            </Link>
            <Link
              href={isSignedIn ? "/subscribe" : "/sign-up"}
              className="text-gray-700 hover:text-emerald-500 transition-colors"
            >
              Subscribe
            </Link>
            <Link
              href="/sign-up"
              className="px-4 py-2 bg-emerald-500 text-white rounded hover:bg-emerald-500 transition"
            >
              Sign Up
            </Link>
          </SignedOut>
        </div>
      </div>
    </nav>
  );
}
