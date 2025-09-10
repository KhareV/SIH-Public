import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: NextRequest) {
  try {
    const userData = await request.json();

    // Path to the user dashboard data file
    const filePath = path.join(
      process.cwd(),
      "public",
      "data",
      "user-dashboard-data.json"
    );

    // Read existing data
    let existingData = [];
    try {
      const fileContent = fs.readFileSync(filePath, "utf8");
      existingData = JSON.parse(fileContent);
    } catch (error) {
      console.log("Creating new user dashboard data file");
      existingData = [];
    }

    // Check if user already exists (update instead of duplicate)
    const existingUserIndex = existingData.findIndex(
      (user: any) =>
        user.clerkUserId === userData.clerkUserId ||
        user.userId === userData.userId
    );

    if (existingUserIndex !== -1) {
      // Update existing user
      existingData[existingUserIndex] = {
        ...existingData[existingUserIndex],
        ...userData,
        lastUpdated: new Date().toISOString(),
      };
    } else {
      // Add new user
      existingData.push({
        ...userData,
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
      });
    }

    // Write back to file
    fs.writeFileSync(filePath, JSON.stringify(existingData, null, 2));

    return NextResponse.json({
      success: true,
      message: "User dashboard data saved successfully",
      userId: userData.userId,
    });
  } catch (error) {
    console.error("Error saving user dashboard data:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to save user dashboard data",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
