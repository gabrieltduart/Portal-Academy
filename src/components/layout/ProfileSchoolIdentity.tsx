import mark from "@/assets/profile-academy-mark.png";
import { usePlatformBrand } from "@/hooks/usePlatformBrand";
interface Props { schoolName?: string; compact?: boolean }
export default function ProfileSchoolIdentity({ schoolName, compact = false }: Props) {
  const { name } = usePlatformBrand();
  return <div className={`flex flex-col items-center text-center ${compact ? "gap-3 px-3" : "gap-2"}`}><img src={mark} alt="" aria-hidden="true" draggable={false} className={compact ? "h-24 w-24 rounded-2xl object-contain" : "profile-school-mark"} /><p className={compact ? "break-words text-xl font-bold leading-tight" : "profile-school-title"}>{schoolName || name}</p><p className="text-base tracking-wide text-muted-foreground">{schoolName ? name : "Sua comunidade escolar"}</p></div>;
}
