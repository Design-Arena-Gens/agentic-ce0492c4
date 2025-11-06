import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const message = String(body?.message ?? "").trim();
    const company = String(body?.company ?? "").trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Name is required." },
        { status: 400 },
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email." },
        { status: 400 },
      );
    }

    if (message.length < 20) {
      return NextResponse.json(
        { error: "Message should be at least 20 characters." },
        { status: 400 },
      );
    }

    if (company) {
      return NextResponse.json(
        { error: "Spam detected." },
        { status: 400 },
      );
    }

    // In a production implementation, this is where you'd pass the payload
    // to your CRM, email service, or queue.
    console.info("New inquiry received:", { name, email, message });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form submission failed", error);
    return NextResponse.json(
      { error: "Unable to process your request right now." },
      { status: 500 },
    );
  }
}
