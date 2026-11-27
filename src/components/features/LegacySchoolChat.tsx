import { useMemo, useState } from "react";
import SchoolChatWidget from "@/components/features/SchoolChatWidget";
import { emptySchoolData } from "@/constants/schoolaiDemo";
export default function LegacySchoolChat() {
  const [open, setOpen] = useState(false);
  const context = useMemo(() => ({ data: emptySchoolData(), role: "family" as const, demo: false }), []);
  return <SchoolChatWidget context={context} open={open} onOpenChange={setOpen} />;
}
