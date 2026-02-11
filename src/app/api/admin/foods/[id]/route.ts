import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function PATCH(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await isAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  try {
    const body = await _request.json();
    const item = await prisma.foodItem.update({
      where: { id },
      data: {
        ...(body.name != null && { name: String(body.name) }),
        ...(body.description != null && { description: body.description ? String(body.description) : null }),
        ...(body.price != null && { price: Number(body.price) }),
        ...(body.category != null && { category: String(body.category) }),
        ...(body.imageUrl != null && { imageUrl: body.imageUrl ? String(body.imageUrl) : null }),
        ...(body.available != null && { available: Boolean(body.available) }),
      },
    });
    return NextResponse.json(item);
  } catch {
    return NextResponse.json({ error: "Not found or invalid data" }, { status: 404 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await isAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  try {
    await prisma.foodItem.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
