import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const admin = await isAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const items = await prisma.foodItem.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(items);
}

export async function POST(request: NextRequest) {
  const admin = await isAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { name, description, price, category, imageUrl, available } = body;
    if (!name || price == null) {
      return NextResponse.json({ error: "Name and price required" }, { status: 400 });
    }
    const item = await prisma.foodItem.create({
      data: {
        name: String(name),
        description: description ? String(description) : null,
        price: Number(price),
        category: category ? String(category) : "general",
        imageUrl: imageUrl ? String(imageUrl) : null,
        available: available !== false,
      },
    });
    return NextResponse.json(item);
  } catch (e) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
