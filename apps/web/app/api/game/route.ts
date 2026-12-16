import { NextRequest, NextResponse } from "next/server";
import { isLocalRequest } from "../../../lib/localRequest";

const API_ORIGIN = process.env.ATHENA_API_ORIGIN ?? "http://api:8000";
const MAX_REQUEST_BYTES = 1_048_576;

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const port = process.env.ATHENA_WEB_PORT ?? "3000";
  const suffix = port === "80" ? "" : `:${port}`;
  const host = request.headers.get("host")?.toLowerCase();
  if (host !== `127.0.0.1${suffix}` && host !== `localhost${suffix}`) {
    return NextResponse.json({ detail: "Nicht erlaubte Anfragequelle." }, { status: 403 });
  }
  return forwardGame(request);
}

export function PUT(request: NextRequest) {
  if (!isLocalRequest(request.headers)) {
    return NextResponse.json({ detail: "Nicht erlaubte Anfragequelle." }, { status: 403 });
  }
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? "")) {
    return NextResponse.json({ detail: "Content-Type application/json erforderlich." }, { status: 415 });
  }
  return forwardGame(request);
}

async function forwardGame(request: NextRequest) {
  try {
    let body;
    if (request.method === "PUT") {
      if (Number(request.headers.get("content-length")) > MAX_REQUEST_BYTES) {
        return NextResponse.json({ detail: "Anfrage ist zu groß." }, { status: 413 });
      }
      body = await request.arrayBuffer();
      if (body.byteLength > MAX_REQUEST_BYTES) {
        return NextResponse.json({ detail: "Anfrage ist zu groß." }, { status: 413 });
      }
    }
    const response = await fetch(`${API_ORIGIN}/v1/game`, {
      method: request.method,
      cache: "no-store",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body,
      signal: AbortSignal.timeout(5_000),
    });
    return new NextResponse(await response.text(), {
      status: response.status,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      { detail: "Der Spielstand ist nicht erreichbar." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
