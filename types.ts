
export enum ThemeColor {
  BLUE = 'blue',
  MINT = 'mint'
}

export interface ClinicData {
  name: string;
  tagline: string;
  location: string;
  phone: string;
  about: string;
  services: string[];
  theme: ThemeColor;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}
