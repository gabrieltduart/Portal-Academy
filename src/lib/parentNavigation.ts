import { PARENT_SECTIONS } from "@/constants/parentNavigation";

export function parentTabHref(tab: string, search: string): string {
  const section = PARENT_SECTIONS.find(item => item.id === tab) || PARENT_SECTIONS[0];
  const params = new URLSearchParams(search);
  params.delete("view");
  const query = params.toString();
  return `${section.path}${query ? `?${query}` : ""}`;
}

export function parentViewFromLocation(pathname: string, search: string): string {
  const section = PARENT_SECTIONS.find(item => item.path === pathname);
  if (section && section.id !== "dashboard") return section.id;
  const legacyView = new URLSearchParams(search).get("view");
  return PARENT_SECTIONS.some(item => item.id === legacyView) ? legacyView! : "dashboard";
}
