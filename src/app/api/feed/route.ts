import { NextResponse } from "next/server";

import connectDB from "../../../../lib/mongodb"; 
import Profile from "../../../../models/Profile"; 
import Swipe from "../../../../models/Swipe"; 
import { CURRENT_USER_ID } from "../../../../lib/constants"; 

export async function GET() {
  try {
    await connectDB();

    // Step 1: Find all profiles already swiped by current user
    const swipedProfiles = await Swipe.find({
      swiperId: CURRENT_USER_ID,
    }).select("targetId");

    // Step 2: Extract profile IDs
    const swipedProfileIds = swipedProfiles.map(
      (swipe) => swipe.targetId
    );

    // Step 3: Fetch profiles excluding already swiped profiles
    const profiles = await Profile.find({
      _id: { $nin: swipedProfileIds },
    })
      .select("name age photo bio location interests")
      .sort({ createdAt: -1 })
      .lean();

    // Step 4: Return feed
    return NextResponse.json(
      {
        success: true,
        count: profiles.length,
        profiles,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Feed API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch profiles",
      },
      { status: 500 }
    );
  }
}