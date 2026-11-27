import { CircleAlert } from "lucide-react";

interface Props { id: string; message?: string }
export default function SupportFieldError({ id, message }: Props) {
  if (!message) return null;
  return <p id={id} role="alert" className="flex items-start gap-2 text-base leading-relaxed"><CircleAlert size={18} className="mt-1 shrink-0" aria-hidden="true" />{message}</p>;
}
