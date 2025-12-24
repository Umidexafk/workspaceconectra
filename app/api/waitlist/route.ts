export const runtime = "nodejs";

import { NextResponse } from "next/server";

// Mock data store for frontend-only implementation
let mockWaitlist: { id: number; email: string; joined_at: Date }[] = [
  { id: 1, email: "test@example.com", joined_at: new Date() },
];

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { message: "Invalid email" },
        { status: 400 }
      );
    }

    // Check if email already exists in mock data
    const existing = mockWaitlist.find(item => item.email === email);

    if (existing) {
      return NextResponse.json(
        { message: "Email already exists" },
        { status: 409 }
      );
    }

    // Add new email to mock data
    const newEntry = {
      id: mockWaitlist.length + 1,
      email,
      joined_at: new Date(),
    };
    mockWaitlist.push(newEntry);

    return NextResponse.json({ success: true, email: newEntry.email });
  } catch (error) {
    console.error("SERVER ERROR:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
