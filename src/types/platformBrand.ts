export interface PlatformBrandHistoryEntry {
  id: number;
  user_id: string | null;
  author_name: string;
  source: "account" | "cloud";
  previous_name: string;
  new_name: string;
  created_at: string;
}
