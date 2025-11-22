// app/api/quote/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const {
      companyName,
      contactName,
      contactRole,
      phoneOrLine,
      email,
      items,
    } = data || {};

    // ตรวจช่องที่จำเป็น
    if (
      !companyName ||
      !contactName ||
      !phoneOrLine ||
      !items ||
      String(companyName).trim() === "" ||
      String(contactName).trim() === "" ||
      String(phoneOrLine).trim() === "" ||
      String(items).trim() === ""
    ) {
      return NextResponse.json(
        { ok: false, error: "กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน" },
        { status: 400 }
      );
    }

    // ตรงนี้คือจุดที่ในอนาคตจะไปต่อกับ Email / Line Notify / DB
    console.log("📩 New quote request from website:", {
      companyName,
      contactName,
      contactRole,
      phoneOrLine,
      email,
      items,
    });

    // ส่งกลับไปให้ฝั่ง client รู้ว่าสำเร็จ
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error handling quote request:", error);
    return NextResponse.json(
      { ok: false, error: "เกิดข้อผิดพลาดในการส่งข้อมูล" },
      { status: 500 }
    );
  }
}
