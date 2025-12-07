import { useThemePresetStore } from "@/store/theme-preset-store";
import { NextResponse } from "next/server";

export async function GET() {
  const presets = useThemePresetStore.getState().getAllPresets();
  
  return new NextResponse(JSON.stringify(presets), {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json",
    },
  });
}