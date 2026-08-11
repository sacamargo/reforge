export interface BrandColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
}

export interface BrandTypography {
  headingFont: string;
  bodyFont: string;
}

export interface Brand {
  id: string;
  workspaceId: string;
  name: string;
  tagline?: string;
  niche: string;
  targetAudience: string;
  toneOfVoice: string[];
  colors: BrandColors;
  typography: BrandTypography;
  createdAt: Date;
  updatedAt: Date;
}
