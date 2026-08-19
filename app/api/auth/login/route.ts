import { NextResponse } from "next/server";
import { ensureSchema, sql } from "@/lib/db";
import {
  createSessionToken,
  setSessionCookie,
  verifyPassword,
} from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    await ensureSchema();
    const { email, password } = (await req.json()) as {
      email?: string;
      password?: string;
    };

    const cleanEmail = (email ?? "").trim().toLowerCase();
    if (!cleanEmail || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const rows = await sql`
      SELECT id, email, password_hash FROM users WHERE email = ${cleanEmail}
    `;
    const user = rows[0] as
      | { id: number; email: string; password_hash: string }
      | undefined;

    if (!user || !(await verifyPassword(password, user.password_hash))) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = await createSessionToken({
      userId: Number(user.id),
      email: user.email,
    });
    await setSessionCookie(token);

    return NextResponse.json({ user: { id: user.id, email: user.email } });
  } catch (err) {
    console.error("[login]", err);
    return NextResponse.json(
      { error: "Something went wrong signing you in." },
      { status: 500 }
    );
  }
}
