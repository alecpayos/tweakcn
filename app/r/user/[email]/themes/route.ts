import { useEditorStore } from "@/store/editor-store";
import { NextResponse } from "next/server";
import { theme, user } from "@/db/schema";
import { db } from "@/db";
import { eq } from "drizzle-orm";

export const dynamic = "force-static";

export async function GET(_req: Request, { params }: { params: Promise<{ email: string }> }) {
  const { email } = await params;

  try {
    const themeState = useEditorStore.getState().themeState;
    
    const themes = await db
    .select()
    .from(theme)
    .leftJoin(user, eq(theme.userId, user.id))
    .where(eq(user.email, email));

    const parsedThemes = [];
    for (const theme of themes) {
      themeState.styles = theme.theme.styles;
      const parsedTheme = {
        id: theme.theme.id,
        name: theme.theme.name,
      };

      parsedThemes.push(parsedTheme);
    }

    return new NextResponse(JSON.stringify(parsedThemes), {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
    });
  } catch (e) {
    console.error("Error fetching the theme registry item:", e);

    return new NextResponse("Failed to fetch the theme registry item.", {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
}
