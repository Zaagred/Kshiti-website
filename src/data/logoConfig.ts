import brandLogo from '../assets/images/regenerated_image_1791552506729.png';

/**
 * Centralised Logo Configuration
 */
export interface LogoConfig {
  imageSrc: string;
  brandTitle: string;
  trademarkSymbol: string;
  tagline: string;
  primaryColor: string;
  headerHeightPx: number;
}

export const LOGO_CONFIG: LogoConfig = {
  // New regenerated official brand logo
  imageSrc: brandLogo,

  brandTitle: 'KSHITI ENTERPRISES',
  trademarkSymbol: '™',
  tagline: 'Premium WPC | PVC | Interior Solutions',
  primaryColor: '#FF3B47',
  headerHeightPx: 144,
};
