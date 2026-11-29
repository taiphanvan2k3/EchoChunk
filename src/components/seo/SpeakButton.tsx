"use client";

import { Volume2 } from "lucide-react";
import { speechService } from "@/lib/client/speech";

interface SpeakButtonProps {
  speechText: string;
  label: string;
}

/** Small client island so static SEO pages can still play the US pronunciation. */
export function SpeakButton({ speechText, label }: SpeakButtonProps) {
  return (
    <button
      type="button"
      className="seo-speak-button"
      aria-label={label}
      title={label}
      onClick={() => speechService.speak(speechText)}
    >
      <Volume2 size={16} />
    </button>
  );
}
