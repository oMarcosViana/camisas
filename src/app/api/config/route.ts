import { NextResponse } from "next/server";
import { getAdminPassword, readSiteConfig, validateSiteConfig, writeSiteConfig } from "@/lib/site-config/server";
import type { SiteConfig } from "@/lib/site-config/types";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const wantsAdmin = url.searchParams.get("admin") === "1";
  const password = url.searchParams.get("password") ?? "";

  if (wantsAdmin && password !== getAdminPassword()) {
    return NextResponse.json({ error: "Invalid password." }, { status: 401 });
  }

  const config = await readSiteConfig();
  return NextResponse.json(config, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    password?: string;
    config?: SiteConfig;
  };

  if (body.password !== getAdminPassword()) {
    return NextResponse.json({ error: "Invalid password." }, { status: 401 });
  }

  if (!body.config) {
    return NextResponse.json({ error: "Missing configuration." }, { status: 400 });
  }

  const errors = validateSiteConfig(body.config);

  if (errors.length > 0) {
    return NextResponse.json({ error: errors.join(" ") }, { status: 400 });
  }

  await writeSiteConfig(body.config);
  return NextResponse.json({ ok: true, config: body.config });
}
