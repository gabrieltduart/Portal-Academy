import { useCallback, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { PresentationContext } from "@/lib/presentationContext";
import { createPresentationState } from "@/constants/presentation";

interface Props { children: ReactNode }
export default function PresentationProvider({ children }: Props) {
  const [state, setState] = useState(createPresentationState);
  const reset = useCallback(() => { setState(createPresentationState()); toast.success("Exemplos reiniciados. Nenhum registro real foi alterado."); }, []);
  const markChecked = useCallback((id: string) => setState(previous => ({ ...previous, checked: [...new Set([...previous.checked, id])] })), []);
  const value = useMemo(() => ({ state, setState, reset, markChecked }), [state, reset, markChecked]);
  return <PresentationContext.Provider value={value}>{children}</PresentationContext.Provider>;
}
