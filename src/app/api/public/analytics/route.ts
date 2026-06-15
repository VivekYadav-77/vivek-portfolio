import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connection";
import { Analytics } from "@/lib/db/models";
import crypto from "crypto";

export async function POST(request: NextRequest) {
  try {
    const { path } = await request.json();

    await connectDB();

    // 1. Get IP address securely
    let ip = request.headers.get("x-forwarded-for") || request.ip || "127.0.0.1";
    // x-forwarded-for can be a comma-separated list if it passed through multiple proxies. Take the first one.
    if (ip.includes(",")) {
      ip = ip.split(",")[0].trim();
    }

    // 2. Hash IP for privacy (GDPR compliance)
    const ipHash = crypto.createHash("sha256").update(ip).digest("hex");

    // 3. Get Vercel Geolocation headers
    const country = request.headers.get("x-vercel-ip-country") || "Unknown";
    const city = request.headers.get("x-vercel-ip-city") || "Unknown";

    // 4. Parse basic user agent info
    const userAgent = request.headers.get("user-agent") || "";
    let browser = "Unknown";
    let device = "desktop";

    if (userAgent.includes("Mobile") || userAgent.includes("Android") || userAgent.includes("iPhone")) {
      device = "mobile";
    } else if (userAgent.includes("Tablet") || userAgent.includes("iPad")) {
      device = "tablet";
    }

    if (userAgent.includes("Chrome")) browser = "Chrome";
    else if (userAgent.includes("Safari") && !userAgent.includes("Chrome")) browser = "Safari";
    else if (userAgent.includes("Firefox")) browser = "Firefox";
    else if (userAgent.includes("Edge")) browser = "Edge";
    
    // Ignore bots
    if (userAgent.toLowerCase().includes("bot") || userAgent.toLowerCase().includes("crawler") || userAgent.toLowerCase().includes("spider")) {
      return NextResponse.json({ success: true, message: "Bot ignored" }, { status: 200 });
    }

    // 5. Save the analytics data
    await Analytics.create({
      ipHash,
      country,
      city: decodeURIComponent(city), // City can be URI encoded sometimes
      browser,
      device,
      path: path || "/",
      visitedAt: new Date(),
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("[Analytics API] Error:", error);
    return NextResponse.json({ error: "Failed to record analytics" }, { status: 500 });
  }
}
