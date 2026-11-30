import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "../../../../lib/mongodb";
import Profile from "../../../../models/Profile";
import Swipe from "../../../../models/Swipe";
import { CURRENT_USER_ID } from "../../../../lib/constants";
import Match from "../../../../models/Match";



export async function POST(request: NextRequest) {
  let session: mongoose.ClientSession | null = null;

  try {
    await connectDB();

    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON body" },
        { status: 400 }
      );
    }

    const { profileId, action } = body;

    // Validate request
    if (!profileId || !action) {
      return NextResponse.json(
        {
          success: false,
          message: "Profile ID and action are required",
        },
        { status: 400 }
      );
    }

    if (!["like", "pass"].includes(action)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid action. Use like or pass",
        },
        { status: 400 }
      );
    }

    if (!mongoose.isValidObjectId(profileId)) {
      return NextResponse.json(
        { success: false, message: "Invalid profile ID" },
        { status: 400 }
      );
    }

    const profile = await Profile.findById(profileId)
      .select("+likedCurrentUser name age photo");

    if (!profile) {
      return NextResponse.json(
        { success: false, message: "Profile not found" },
        { status: 404 }
      );
    }

    // Start transaction
    session = await mongoose.startSession();

    let isMatch = false;
    let matchedAt: Date | null = null;

    await session.withTransaction(async () => {
      // Save swipe
      await Swipe.create(
        [
          {
            swiperId: CURRENT_USER_ID,
            targetId: profile._id,
            action,
          },
        ],
        { session }
      );

      // Check mutual like
      if (action === "like" && profile.likedCurrentUser) {
        const matchKey = [
          CURRENT_USER_ID,
          profile._id.toString(),
        ]
          .sort()
          .join("_");

        const match = await Match.findOneAndUpdate(
          { matchKey },
          {
            $setOnInsert: {
              userId: CURRENT_USER_ID,
              profileId: profile._id,
              matchKey,
            },
          },
          {
            upsert: true,
            new: true,
            session,
          }
        );

        isMatch = true;
        matchedAt = match.createdAt;
      }
    });

    return NextResponse.json({
      success: true,
      isMatch,
      message: isMatch
        ? "It's a Match!"
        : action === "like"
          ? "Like recorded successfully"
          : "Profile passed successfully",
      match: isMatch
        ? {
            id: profile._id.toString(),
            name: profile.name,
            age: profile.age,
            photo: profile.photo,
            matchedAt,
          }
        : null,
    });
  } catch (error: unknown) {
    // Duplicate swipe
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "You have already swiped on this profile",
        },
        { status: 409 }
      );
    }

    console.error("Swipe API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to process swipe",
      },
      { status: 500 }
    );
  } finally {
    if (session) {
      await session.endSession();
    }
  }
}