import categories from '@/data/vendor-social-previews.json';

export function vendorSocialPreview(canonicalPath: string) {
  if (canonicalPath.replace(/\/$/, '') === '/fluidrwa/verdict-machine') {
    return {
      image: '/assets/social/verdict-machine-glass-v1.jpg',
      alt: 'Verdict Machine: Onchain Risk Monitoring | FluidRWA Company Profile'
    };
  }
  if (canonicalPath.replace(/\/$/, '') === '/fluidrwa/onino') {
    return {
      image: '/assets/social/onino-glass-v1.jpg',
      alt: 'ONINO: Tokenization Platform | FluidRWA Company Profile'
    };
  }
  let slug = canonicalPath.replace(/^\/vendors\//, '').replace(/^\//, '').replace(/\/$/, '');
  if (['vendors', 'vendor-ecosystem'].includes(slug)) slug = 'web3vendorecosystem';
  const label = (categories as Record<string, string[]>)[slug];
  if (!label) return undefined;
  return {
    image: `/assets/social/vendor-categories/${slug}-glass-v1.jpg`,
    alt: `FluidRWA: ${label.join(' ')}. Professional glass architecture category cover.`
  };
}
