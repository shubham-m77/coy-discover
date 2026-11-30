import { NextResponse } from "next/server";
import connectDB from "../../../../lib/mongodb";
import Match from "../../../../models/Match";
import { CURRENT_USER_ID } from "../../../../lib/constants";


export async function GET() {
  try {
    await connectDB();

    const matches = await Match.find({
      userId: CURRENT_USER_ID,
    })
      .populate({
        path: "profileId",
        select: "name age photo bio location interests",
      })
      .sort({ createdAt: -1 })
      .lean();

    // Return only public profile information
    const formattedMatches = matches
      .filter((match) => match.profileId !== null)
      .map((match) => {
        const profile = match.profileId as unknown as {
          _id: { toString(): string };
          name: string;
          age: number;
          photo: string;
          bio: string;
          location: string;
          interests: string[];
        };

        return {
          matchId: match._id.toString(),
          matchedAt: match.createdAt,
          profile: {
            id: profile._id.toString(),
            name: profile.name,
            age: profile.age,
            photo: profile.photo,
            bio: profile.bio,
            location: profile.location,
            interests: profile.interests,
          },
        };
      });

    return NextResponse.json(
  {
    success: true,
    count: formattedMatches.length,
    matches: formattedMatches,
  },
  {
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  }
);
  } catch (error) {
    console.error("Matches API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch matches",
      },
      { status: 500 }
    );
  }
}