
import {
  NextResponse,
  type NextRequest,
} from "next/server";

import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code =
    request.nextUrl.searchParams.get("code");

  const appUrl = process.env.APP_URL!;

  if (code) {
    const supabase = await createClient();

    const { error } =
      await supabase.auth.exchangeCodeForSession(
        code
      );

    if (!error) {
      return NextResponse.redirect(
        new URL("/dashboard", appUrl),
        {
          headers: {
            "Cache-Control": "private, no-store",
          },
        }
      );
    }

    console.error("Callback error:", error.code);
  }

  return NextResponse.redirect(
    new URL("/auth/error", appUrl),
    {
      headers: {
        "Cache-Control": "private, no-store",
      },
    }
  );
}
