import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    const userData = await req.json();

    // Path to the onboarding data file
    const dataPath = path.join(
      process.cwd(),
      "public",
      "data",
      "onboarding-data.json"
    );

    // Read existing onboarding data
    let onboardingData;
    try {
      const fileContents = await fs.readFile(dataPath, "utf8");
      onboardingData = JSON.parse(fileContents);
    } catch (error) {
      // If file doesn't exist, create a default structure
      onboardingData = {
        users: [],
        onboardingStats: {
          totalUsers: 0,
          completedOnboarding: 0,
          verificationSuccess: "98.7%",
          averageCompletionTime: "12 mins",
          completionRate: "94.2%",
        },
        systemInfo: {
          currentDateTime: new Date().toISOString(),
          version: "2.1.0",
        },
      };
    }

    // Add new user to the users array
    const newUser = {
      ...userData,
      id: userData.userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onboardingData.users.push(newUser);

    // Update stats
    onboardingData.onboardingStats.totalUsers += 1;
    onboardingData.onboardingStats.completedOnboarding += 1;
    onboardingData.systemInfo.currentDateTime = new Date().toISOString();

    // Ensure directory exists
    const dir = path.dirname(dataPath);
    await fs.mkdir(dir, { recursive: true });

    // Write back to file
    await fs.writeFile(dataPath, JSON.stringify(onboardingData, null, 2));

    return NextResponse.json({
      success: true,
      message: "User data saved successfully",
      userId: userData.userId,
    });
  } catch (error) {
    console.error("Error saving user data:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Error saving user data",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
