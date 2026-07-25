import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log("[Quote Request]", JSON.stringify(body, null, 2));

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you for your inquiry! Our team will reach out to you within 24 hours to discuss your needs and schedule your first visit.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message:
          "We could not process your request. Please try again or call us directly.",
      },
      { status: 400 }
    );
  }
}
