import fs from "node:fs";
import path from "node:path";
import Invitation from "@/components/Invitation";
import { wedding } from "@/config/wedding";
import { isSupabaseConfigured } from "@/lib/supabase";
import { isTelegramConfigured } from "@/lib/telegram";

export const dynamic = "force-dynamic";

function publicAssetExists(assetPath: string): boolean {
  const rel = assetPath.replace(/^\//, "");
  if (!rel) return false;
  return fs.existsSync(path.join(process.cwd(), "public", rel));
}

export default function HomePage() {
  const hasCouplePhoto = publicAssetExists(wedding.media.couplePhoto);
  const hasMusicFile = publicAssetExists(wedding.media.music);
  const rsvpConfigured = isSupabaseConfigured() || isTelegramConfigured();

  return (
    <Invitation
      hasCouplePhoto={hasCouplePhoto}
      hasMusicFile={hasMusicFile}
      rsvpConfigured={rsvpConfigured}
    />
  );
}
