import { ArrowUpRight, MessageCircle } from "lucide-react";
interface Props { onOpen: () => void }
export default function ProfileSofiaPrompt({ onOpen }: Props) {
  return <button type="button" className="profile-sofia-prompt" onClick={onOpen} aria-controls="school-chat-panel"><MessageCircle size={30} strokeWidth={1.8} aria-hidden="true" /><span>Fale com a Sofia<span className="hidden sm:inline"> sobre sua rotina escolar</span>…</span><ArrowUpRight size={23} className="ml-auto shrink-0 text-primary" aria-hidden="true" /></button>;
}
