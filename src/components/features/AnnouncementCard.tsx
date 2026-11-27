import { Announcement } from "@/types";
import { formatDate } from "@/lib/utils";
import { Info, AlertTriangle, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  announcement: Announcement;
}

const typeConfig = {
  info:    { icon: Info,          bg: "bg-blue-50",   border: "border-blue-100",   text: "text-blue-600",   badge: "bg-blue-100 text-blue-700" },
  warning: { icon: AlertTriangle, bg: "bg-amber-50",  border: "border-amber-100",  text: "text-amber-600",  badge: "bg-amber-100 text-amber-700" },
  success: { icon: CheckCircle,   bg: "bg-emerald-50", border: "border-emerald-100", text: "text-emerald-600", badge: "bg-emerald-100 text-emerald-700" },
};

export default function AnnouncementCard({ announcement }: Props) {
  const config = typeConfig[announcement.type];
  const Icon = config.icon;

  return (
    <div className={cn("rounded-2xl border p-4", config.bg, config.border)}>
      <div className="flex items-start gap-3">
        <Icon className={cn("w-5 h-5 flex-shrink-0 mt-0.5", config.text)} />
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-slate-800">{announcement.title}</h4>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">{announcement.content}</p>
          <p className="text-xs text-slate-400 mt-2">{formatDate(announcement.date)}</p>
        </div>
      </div>
    </div>
  );
}
