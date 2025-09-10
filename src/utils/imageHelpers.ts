// Image optimization utilities

export interface ImageConfig {
  width: number;
  height: number;
  quality?: number;
  format?: 'webp' | 'jpg' | 'png';
}

export const generateImageSrcSet = (
  baseUrl: string,
  configs: ImageConfig[]
): string => {
  return configs
    .map((config) => {
      const params = new URLSearchParams({
        w: config.width.toString(),
        h: config.height.toString(),
        ...(config.quality && { q: config.quality.toString() }),
        ...(config.format && { f: config.format }),
        fit: 'crop',
        crop: 'center'
      });
      return `${baseUrl}?${params.toString()} ${config.width}w`;
    })
    .join(', ');
};

export const getOptimizedImageUrl = (
  baseUrl: string,
  config: ImageConfig
): string => {
  const params = new URLSearchParams({
    w: config.width.toString(),
    h: config.height.toString(),
    ...(config.quality && { q: config.quality.toString() }),
    ...(config.format && { f: config.format }),
    fit: 'crop',
    crop: 'center'
  });
  return `${baseUrl}?${params.toString()}`;
};

// Common image configurations
export const IMAGE_CONFIGS = {
  thumbnail: { width: 150, height: 150, quality: 80, format: 'webp' as const },
  small: { width: 300, height: 300, quality: 85, format: 'webp' as const },
  medium: { width: 600, height: 400, quality: 90, format: 'webp' as const },
  large: { width: 1200, height: 800, quality: 95, format: 'webp' as const },
  hero: { width: 1920, height: 1080, quality: 95, format: 'webp' as const }
};

// Generate responsive srcset for different breakpoints
export const generateResponsiveSrcSet = (baseUrl: string) => {
  return generateImageSrcSet(baseUrl, [
    IMAGE_CONFIGS.thumbnail,
    IMAGE_CONFIGS.small,
    IMAGE_CONFIGS.medium,
    IMAGE_CONFIGS.large
  ]);
};

// Lazy loading configuration
export const LAZY_LOADING_CONFIG = {
  rootMargin: '50px 0px',
  threshold: 0.1
};
