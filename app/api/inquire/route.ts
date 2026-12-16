import { NextRequest, NextResponse } from "next/server";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, maxLen);
}

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Too many inquiry requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { error: "Unsupported content type." },
        { status: 415 }
      );
    }

    const body = await request.json();
    const name = cleanText(body?.name, 100);
    const phone = cleanText(body?.phone, 30);
    const eventType = cleanText(body?.eventType, 100);
    const eventDate = cleanText(body?.eventDate, 30);
    const city = cleanText(body?.city, 80);

    const phoneDigits = phone.replace(/\D/g, "");

    if (name.length < 2 || phoneDigits.length < 10) {
      return NextResponse.json(
        { error: "Valid name and 10-digit phone number are required." },
        { status: 400 }
      );
    }

    if (eventDate && !/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
      return NextResponse.json(
        { error: "Invalid event date format." },
        { status: 400 }
      );
    }

    console.info("[INQUIRY_RECEIVED]", {
      timestamp: new Date().toISOString(),
      eventType,
      eventDate,
      city,
    });

    return NextResponse.json({
      success: true,
      message: "Inquiry recorded successfully. Proceeding to WhatsApp.",
      data: { name, eventType, eventDate, city },
    });
  } catch (error) {
    console.error("Inquiry API Error:", error);
    return NextResponse.json(
      { error: "Internal server error processing inquiry." },
      { status: 500 }
    );
  }
}
