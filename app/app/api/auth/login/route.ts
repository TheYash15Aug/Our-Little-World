
import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const allowedUsers = ["yash", "sunshine"];

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    const normalizedUsername =
      typeof username === "string" ? username.trim().toLowerCase() : "";

    if (
      !allowedUsers.includes(normalizedUsername) ||
      typeof password !== "string" ||
      password.length === 0
    ) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const supabase = await createSupabaseServerClient();

    const { error } = await supabase.auth.signInWithPassword({
      email: `${normalizedUsername}@ourlittleworld.invalid`,
      password,
    });

    if (error) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
