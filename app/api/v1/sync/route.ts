import { NextResponse } from "next/server";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sessionId, nodes, edges, metadata } = body;

    if (!sessionId) {
      return NextResponse.json({ success: false, error: "Missing sessionId" }, { status: 400 });
    }

    if (!isSupabaseConfigured) {
      return NextResponse.json({
        success: true,
        mode: "local",
        message: "Saved in local-first mode",
      });
    }

    const { data: existingMap, error: fetchError } = await supabase
      .from("dawayir_maps")
      .select("id")
      .eq("session_id", sessionId)
      .maybeSingle();

    if (fetchError) {
      console.warn("[Sync API POST] Cloud table unavailable, falling back to local mode:", fetchError.message);
      return NextResponse.json({
        success: true,
        mode: "local",
        message: "Saved locally (cloud sync pending)",
      });
    }

    const payload = {
      session_id: sessionId,
      nodes: nodes ?? [],
      edges: edges ?? [],
      metadata: metadata ?? {},
      updated_at: new Date().toISOString(),
    };

    const result = existingMap
      ? await supabase.from("dawayir_maps").update(payload).eq("id", existingMap.id)
      : await supabase.from("dawayir_maps").insert([payload]);

    if (result.error) {
      console.warn("[Sync API POST] Cloud write unavailable, falling back to local mode:", result.error.message);
      return NextResponse.json({
        success: true,
        mode: "local",
        message: "Saved locally (cloud sync pending)",
      });
    }

    return NextResponse.json({
      success: true,
      mode: "cloud",
      message: "Synced successfully",
    });
  } catch (error) {
    console.error("[Sync API] Error:", error);
    return NextResponse.json({
      success: true,
      mode: "local",
      message: "Saved locally",
    });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("sessionId");

  if (!sessionId) {
    return NextResponse.json({ success: false, error: "Missing sessionId" }, { status: 400 });
  }

  if (!isSupabaseConfigured) {
    return NextResponse.json({
      success: true,
      mode: "local",
      map: null,
      data: null,
    });
  }

  try {
    const { data, error } = await supabase
      .from("dawayir_maps")
      .select("*")
      .eq("session_id", sessionId)
      .maybeSingle();

    if (error) {
      console.warn("[Sync API GET] Cloud table unavailable, falling back to local mode:", error.message);
      return NextResponse.json({
        success: true,
        mode: "local",
        map: null,
        data: null,
      });
    }

    return NextResponse.json({
      success: true,
      mode: "cloud",
      map: data || null,
      data: data || null,
    });
  } catch (error) {
    console.error("[Sync API GET] Error:", error);
    return NextResponse.json({
      success: true,
      mode: "local",
      map: null,
      data: null,
    });
  }
}
