import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
    );

    const body = await request.json();
    const {
      full_name,
      email,
      phone,
      city,
      occupation,
      interested_in,
      stay_duration,
      pricing_interest,
      additional_comments,
    } = body;

    if (!full_name || !email || !phone || !city || !occupation || !stay_duration || !pricing_interest) {
      return NextResponse.json(
        { error: "All required fields must be filled" },
        { status: 400 }
      );
    }

    if (!interested_in || interested_in.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one interest" },
        { status: 400 }
      );
    }

    const { error } = await supabase.from("waitlist").insert({
      full_name,
      email,
      phone,
      city,
      occupation,
      interested_in,
      stay_duration,
      pricing_interest,
      additional_comments: additional_comments || null,
    });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "This email is already on the waitlist" },
          { status: 409 }
        );
      }
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
