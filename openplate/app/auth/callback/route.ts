import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  applyJoinIntentAfterSignUp,
  type JoinIntent,
} from "@/lib/actions/cohort-enrollment";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/dashboard";

  if (code) {
    const supabase = await createServerSupabaseClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("id, handle")
          .eq("id", user.id)
          .maybeSingle();
        if (!profile) {
          await supabase.from("profiles").insert({
            id: user.id,
            email: user.email ?? "",
          });
          const cookieStore = await cookies();
          const raw = cookieStore.get("join_intent")?.value;
          const intent: JoinIntent =
            raw === "competitor" || raw === "viewer" ? raw : "viewer";
          await applyJoinIntentAfterSignUp(intent);
          const res = NextResponse.redirect(`${origin}/onboarding`);
          res.cookies.set("join_intent", "", { path: "/", maxAge: 0 });
          return res;
        }
        if (!profile.handle) {
          return NextResponse.redirect(`${origin}/onboarding`);
        }
      }
      const res = NextResponse.redirect(`${origin}${next}`);
      res.cookies.set("join_intent", "", { path: "/", maxAge: 0 });
      return res;
    }
  }

  return NextResponse.redirect(`${origin}/sign-in?error=auth`);
}
