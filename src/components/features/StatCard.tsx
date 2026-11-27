import { cn } from "@/lib/utils";

interface Props {
  icon: string;
  label: string;
  value: string | number;
  subtitle?: string;
  color?: "blue" | "green" | "amber" | "red" | "purple";
}

const colorMap = {
  blue:   { bg: "bg-blue-50",   icon: "bg-blue-600",   text: "text-blue-600" },
  green:  { bg: "bg-emerald-50", icon: "bg-emerald-600", text: "text-emerald-600" },
  amber:  { bg: "bg-amber-50",  icon: "bg-amber-500",  text: "text-amber-600" },
  red:    { bg: "bg-red-50",    icon: "bg-red-600",    text: "text-red-600" },
  purple: { bg: "bg-purple-50", icon: "bg-purple-600", text: "text-purple-600" },
};

export default function StatCard({ icon, label, value, subtitle, color = "blue" }: Props) {
  const c = colorMap[color];
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-card flex items-center gap-4">
      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0", c.icon)}>
        <span className="text-white text-xl">{icon}</span>
      </div>
      <div>
        <p className="text-slate-500 text-xs font-medium">{label}</p>
        <p className={cn("text-2xl font-bold font-heading", c.text)}>{value}</p>
        {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}
