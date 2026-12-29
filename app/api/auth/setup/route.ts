
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

const accounts = {
  yash: "yash@ourlittleworld.invalid",
  sunshine: "sunshine@ourlittleworld.invalid",
};

export async function POST(request: Request) {
  try {
    const { token, username, password } = await request.json();

    if (
      !process.env.ACCOUNT_SETUP_TOKEN ||
      typeof token !== "string" ||
      token !== process.env.ACCOUNT_SETUP_TOKEN
    ) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    if (
      typeof username !== "string" ||
      !Object.hasOwn(accounts, username.toLowerCase()) ||
      typeof password !== "string" ||
      password.length < 12
    ) {
      return NextResponse.json(
        { error: "Invalid username or password. Use at least 12 characters." },
        { status: 400 }
      );
    }

    const normalized = username.toLowerCase() as keyof typeof accounts;
    const email = accounts[normalized];
    const supabase = createAdminClient();

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });

    if (error || !data.user) {
      return NextResponse.json(
        { error: "Account creation failed. Check whether this account already exists." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Account created successfully.",
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
