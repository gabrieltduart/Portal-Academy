import { createContext } from "react";
import type { PresentationContextValue } from "@/types/presentation";
export const PresentationContext = createContext<PresentationContextValue | null>(null);
