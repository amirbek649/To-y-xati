"use client";

import { useEffect, useState } from "react";
import { Check, Link2, Send, Share2 } from "lucide-react";
import { getTelegramShareUrl, wedding } from "@/config/wedding";
import { CornerFlourish, FloralDivider } from "./FloralOrnament";

export default function ShareSection() {
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  function getShareUrl() {
    if (wedding.share.url.trim()) return wedding.share.url.trim();
    if (typeof window !== "undefined") return window.location.href;
    return "";
  }

  function handleTelegramShare() {
    const shareUrl = getTelegramShareUrl(getShareUrl());
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  }

  async function handleCopyLink() {
    const url = getShareUrl();
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API mavjud bo'lmasa xatolik bermaydi
    }
  }

  async function handleNativeShare() {
    const url = getShareUrl();
    if (!url || !navigator.share) return;
    try {
      await navigator.share({
        title: `${wedding.couple.groom} & ${wedding.couple.bride}`,
        text: wedding.share.telegramText || wedding.texts.invite,
        url,
      });
    } catch {
      // Foydalanuvchi ulashishni bekor qilsa e'tiborsiz qoldiriladi
    }
  }

  return (
    <footer className="luxury-card relative w-full space-y-5 overflow-hidden px-6 py-10 text-center sm:px-10 sm:py-12">
      <CornerFlourish position="top-left" />
      <CornerFlourish position="top-right" />
      <CornerFlourish position="bottom-left" />
      <CornerFlourish position="bottom-right" />

      <p className="font-serif text-2xl italic leading-relaxed text-ink sm:text-[1.7rem]">
        {wedding.texts.closing}
      </p>

      <FloralDivider />

      <div className="space-y-1">
        <p className="text-xs uppercase tracking-[0.22em] text-muted-ink">
          {wedding.texts.closingNote}
        </p>
        <p className="font-serif text-4xl font-semibold text-gold-dark sm:text-5xl">
          {wedding.couple.groom} <span className="font-normal text-gold">&amp;</span>{" "}
          {wedding.couple.bride}
        </p>
      </div>

      <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          onClick={handleTelegramShare}
          className="btn-primary w-full sm:w-auto"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Telegramda ulashish</span>
        </button>

        <button
          type="button"
          onClick={handleCopyLink}
          className="btn-outline w-full sm:w-auto"
        >
          {copied ? (
            <Check className="h-4 w-4 text-gold-dark" aria-hidden="true" />
          ) : (
            <Link2 className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{copied ? "Havola nusxalandi" : "Havolani nusxalash"}</span>
        </button>

        {canNativeShare && (
          <button
            type="button"
            onClick={handleNativeShare}
            className="btn-outline w-full sm:w-auto"
            aria-label="Boshqa ilovalar orqali ulashish"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <span>Boshqa ilovalar</span>
          </button>
        )}
      </div>
    </footer>
  );
}
