import { useContext } from "react";
import { PresentationContext } from "@/lib/presentationContext";
export function usePresentation() {
  const context = useContext(PresentationContext);
  if (!context) throw new Error("A apresentação precisa estar dentro do seu contexto local.");
  return context;
}
