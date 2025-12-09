import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { merchantId, apiKey, apiSecret } = body;

    if (!merchantId || !apiKey || !apiSecret) {
      return NextResponse.json({ error: "All fields required" }, { status: 400 });
    }

    const ghlAccountId = "usHjquvW43llwmLmGtya";

    await prisma.user.update({
      where: { ghlAccountId },
      data: {
        peachMerchantId: merchantId,
        peachApiKey: apiKey,
        peachApiSecret: apiSecret,
      },
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Peach Connect Error:", err);
    return NextResponse.json({ error: "Failed to connect Peach Payments" }, { status: 500 });
  }
}
