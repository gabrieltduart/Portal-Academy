import { MessageCircle } from "lucide-react";
import sofiaAvatar from "@/assets/sofia-avatar.png";

interface SofiaAccessButtonProps {
  onOpen: () => void;
  isActive: boolean;
}

export default function SofiaAccessButton({ onOpen, isActive }: SofiaAccessButtonProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-pressed={isActive}
      aria-controls="sofia-assistant"
      className="flex min-h-11 shrink-0 items-center gap-3 rounded-2xl border border-primary bg-accent px-4 py-2 text-base font-semibold text-foreground transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-90 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <img src={sofiaAvatar} alt="" className="h-10 w-10 rounded-xl object-cover" />
      <span>Conversar com Sofia</span>
      <MessageCircle size={20} aria-hidden="true" className="hidden sm:block" />
    </button>
  );
}
