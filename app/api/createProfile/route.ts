import { currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export async function POST() {
  const clerkUser = await currentUser();

  try {
    if (!clerkUser) {
      return NextResponse.json({
        error: "User not found in clerk",
        status: 404,
      });
    }

    const email = clerkUser?.emailAddresses[0].emailAddress;
    if (!email) {
      return NextResponse.json({
        error: "User does not have a email address ",
        status: 404,
      });
    }

    const existingProfile = await prisma.profile.findUnique({
      where: {
        userId: clerkUser.id,
      },
    });

    if (existingProfile) {
      return NextResponse.json({
        error: "Profile already exists",
        status: 400,
      });
    }

    await prisma.profile.create({
      data: {
        userId: clerkUser.id,
        email,
        subscriptionTier: null,
        stripeSubscriptionId: null,
        subscriptionActive: false,
      },
    });

    return NextResponse.json({
      message: "Profile created successfully",
      status: 201,
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal error", status: 500 });
  }
}
