import { usePlatformBrand } from "@/hooks/usePlatformBrand";
import academyMark from "@/assets/login-academy-mark.png";

export default function LoginBrand() {
  const { name } = usePlatformBrand();
  const [first, ...rest] = name.trim().split(/\s+/);
  return <div className="academy-login-brand" aria-label={name}>
    <img src={academyMark} alt="" width={128} height={128} className="academy-login-mark" />
    <p className="academy-login-name"><span>{first}</span>{rest.length > 0 && <span>{rest.join(" ")}</span>}</p>
  </div>;
}
