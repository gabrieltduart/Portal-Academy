import type { ReactNode } from "react";

export interface NavigationItem {
  id: string;
  label: string;
  icon: ReactNode;
  path?: string;
  group?: string;
}

export interface ParentSection extends NavigationItem {
  path: string;
  description: string;
  area: "academic" | "support" | "health" | "notices" | "staff";
  access?: "support" | "health";
}
