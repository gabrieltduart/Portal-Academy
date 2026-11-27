export interface PortalAppearance {
  logo_path: string | null;
  opacity_percent: number;
  size_percent: number;
  revision: number;
}
export interface AppearanceFormValues {
  opacity: number;
  size: number;
  publicConsent: boolean;
  removeLogo: boolean;
}
export interface SaveAppearanceInput {
  file: File | null;
  logoPath: string | null;
  values: AppearanceFormValues;
  revision: number;
  userId: string;
}
