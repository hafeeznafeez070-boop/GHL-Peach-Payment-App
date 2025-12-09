import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function GET(req: NextRequest) {

  const appUrl = new URL(req.nextUrl).origin



  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.json({ error: "Missing code" }, { status: 400 });
  }

  try {
    console.log("🔑 Exchanging code for token...");
    const params = new URLSearchParams({
      client_id: process.env.GHL_CLIENT_ID!,
      client_secret: process.env.GHL_CLIENT_SECRET!,
      grant_type: "authorization_code",
      code,
      redirect_uri: process.env.GHL_REDIRECT_URI!,
    });

    const tokenRes = await fetch("https://services.leadconnectorhq.com/oauth/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });

    const tokenData = await tokenRes.json();
    console.log("🪙 GHL Token Response:", tokenData);

    if (!tokenData.access_token) {
      return NextResponse.json({ error: "Failed to get token", tokenData }, { status: 400 });
    }

    const ghlAccountId = tokenData.locationId || tokenData.companyId || "unknown";
    const existingUser = await prisma.user.findUnique({
      where: { ghlAccountId },
    });

    if (existingUser) {
      console.log("👤 Existing user found:", ghlAccountId);

      await prisma.user.update({
        where: { ghlAccountId },
        data: {
          ghlAccessToken: tokenData.access_token,
          ghlRefreshToken: tokenData.refresh_token,
        },
      });

      

      return NextResponse.redirect(`${appUrl}/dashboard`);
    }

    await prisma.user.create({
      data: {
        ghlAccountId,
        ghlAccessToken: tokenData.access_token,
        ghlRefreshToken: tokenData.refresh_token,
      },
    });

    console.log("✅ New user saved successfully:", ghlAccountId);

    return NextResponse.redirect(`${appUrl}/dashboard`);

  } catch (err) {
    console.error("❌ OAuth Callback Error:", err);
    return NextResponse.json({ error: "OAuth failed" }, { status: 500 });
  }
}
