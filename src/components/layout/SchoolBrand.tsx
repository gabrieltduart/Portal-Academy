import { GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import { usePlatformBrand } from "@/hooks/usePlatformBrand";
interface Props { displayName?: string }
export default function SchoolBrand({ displayName }: Props) {
  const { name } = usePlatformBrand();
  const label = displayName || name;
  const [first, ...rest] = label.split(/\s+/);
  return <Link to="/" aria-label={`${label} · início`} className="inline-flex min-h-11 min-w-0 max-w-full items-center gap-3 rounded-lg focus-visible:ring-2 focus-visible:ring-ring"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground"><GraduationCap size={25} strokeWidth={1.8} aria-hidden="true" /></span><span className="min-w-0 font-heading text-xl font-bold leading-tight tracking-tight [overflow-wrap:anywhere]"><span className="block">{first}</span>{rest.length > 0 && <span className="block text-primary">{rest.join(" ")}</span>}</span></Link>;
}
