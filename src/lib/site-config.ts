export interface SiteConfig {
  // Contact
  phone: string
  whatsapp: string
  email: string
  address: string
  hours: string
  maps_embed_url: string

  // Home Hero
  hero_eyebrow: string
  hero_subheading: string
  hero_heading: string
  hero_subtitle: string
  hero_cta: string
  hero_image_1: string
  hero_image_2: string

  // Promo bar
  promo_bar: string

  // Home Reviews
  review_1_name: string
  review_1_text: string
  review_2_name: string
  review_2_text: string
  review_3_name: string
  review_3_text: string
  review_4_name: string
  review_4_text: string

  // About
  about_tagline: string
  about_philosophie: string
  about_histoire: string
  about_histoire_2: string
  about_histoire_3: string
  about_image: string

  // About values
  valeur_1_title: string
  valeur_1_text: string
  valeur_2_title: string
  valeur_2_text: string
  valeur_3_title: string
  valeur_3_text: string

  // Social
  instagram: string
  instagram_url: string
  facebook_url: string
  tiktok: string
  tiktok_url: string
  youtube_url: string

  // Footer
  footer_tagline: string
  footer_brand_desc: string
  newsletter_title: string
  newsletter_subtitle: string
  logo_url: string

  // SEO
  meta_title: string
  meta_description: string
  og_image: string

  [key: string]: string
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  phone: '0550 85 86 85',
  whatsapp: '213550858685',
  email: 'contact@lebardohome.dz',
  address: "Sidi M'Hamed, Alger 16000, Algérie",
  hours: '6j/7 · 09h00 – 19h00 (Fermé le vendredi)',
  maps_embed_url: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3196.3896528844484!2d3.047718299999999!3d36.7612188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fb34815af4b6d%3A0x66d0f78300d9008d!2sLe%20Bardo%20Home!5e0!3m2!1sfr!2sdz!4v1796332607100!5m2!1sfr!2sdz',

  hero_eyebrow: "LE BARDO HOME · MOBILIER & DESIGN D'EXCEPTION",
  hero_subheading: "L'art du confort pour",
  hero_heading: "espaces d'exception",
  hero_subtitle: 'Matières nobles, proportions sculpturales et finitions artisanales pensées pour sublimer vos espaces de vie.',
  hero_cta: 'Nous contacter',
  hero_image_1: '/hero/hero-1.jpg',
  hero_image_2: '/hero/hero-2.jpg',

  promo_bar: "Livraison + montage dans les 69 wilayas · Showroom à Sidi M'Hamed (Alger)",

  review_1_name: 'Sonia Rouane',
  review_1_text: "J’ai commandé deux tables de nuit ainsi qu’une commode et je suis pleinement satisfaite de mon expérience. Le travail est soigné, la qualité est au rendez-vous et le rapport qualité-prix est excellent. Je recommande vivement !",
  review_2_name: 'Wahiba Amied',
  review_2_text: "J’ai commandé mon lit et des tables de chevet chez Le Bardo Home et je suis pleinement satisfaite de mon expérience, du début à la fin ! Le produit est de très belle qualité et conforme à mes attentes.",
  review_3_name: 'Sihem Bella',
  review_3_text: "Je vous remercie infiniment pour votre service. La qualité du meuble est extrêmement magnifique, je recommande votre magasin les yeux fermés.",
  review_4_name: 'Client vérifié · Alger',
  review_4_text: "Très belle découverte au showroom Le Bardo Home à Sidi M'Hamed : chambres, armoires et finitions d'une grande élégance.",

  about_tagline: "L'Art du Mobilier d'Exception",
  about_philosophie: "Le Bardo Home conçoit et sélectionne des pièces qui allient l'élégance intemporelle et le design contemporain le plus pointu.",
  about_histoire: "Fondée avec la vision d'offrir un mobilier d'excellence en Algérie, Le Bardo Home s'impose comme une référence incontournable de l'ameublement et de la décoration à Alger.",
  about_histoire_2: "Chaque collection est le fruit d'un dialogue entre notre savoir-faire et les grands courants du design international.",
  about_histoire_3: "Nous sélectionnons rigoureusement nos matériaux pour vous offrir durabilité, confort et raffinement au quotidien.",
  about_image: '/images/bardo-showroom.jpg',

  valeur_1_title: 'Excellence',
  valeur_1_text: 'Chaque pièce est fabriquée avec les meilleurs matériaux et un savoir-faire artisanal exceptionnel.',
  valeur_2_title: 'Authenticité',
  valeur_2_text: "Des designs raffinés et uniques qui racontent une histoire et subliment votre intérieur.",
  valeur_3_title: 'Service Client',
  valeur_3_text: "Un accompagnement personnalisé du début à la fin, du conseil showroom jusqu'à l'installation chez vous.",

  instagram: 'lebardohome',
  instagram_url: 'https://www.instagram.com/lebardohome/',
  facebook_url: 'https://www.facebook.com',
  tiktok: 'tiktok.com',
  tiktok_url: 'https://www.tiktok.com',
  youtube_url: 'https://maps.app.goo.gl/ChNr7a8y8A5ytSfe7',

  footer_tagline: "Mobilier d'exception pour intérieurs modernes",
  footer_brand_desc: "Le Bardo Home : votre partenaire d'excellence en mobilier haut de gamme et décoration à Sidi M'Hamed, Alger.",
  newsletter_title: 'Nouveautés | Arrivages',
  newsletter_subtitle: 'Recevez nos nouvelles collections en avant-première',
  logo_url: '/taskbarlogo.png',

  meta_title: "Le Bardo Home | Mobilier & Design d'Exception · Sidi M'Hamed, Alger",
  meta_description: "Le Bardo Home à Sidi M'Hamed, Alger : Chambres à coucher, armoires, commodes, fauteuils et coiffeuses d'exception façonnés pour sublimer vos intérieurs.",
  og_image: '/images/bardo-showroom.jpg',
}

export const PUBLIC_SITE_CONFIG_STORAGE_URL =
  'https://vhzgasepkcdhnpcinntb.supabase.co/storage/v1/object/public/products/site-config.json'

export function getSafeMapEmbedUrl(url?: string): string {
  if (!url || typeof url !== 'string' || !url.trim()) {
    return DEFAULT_SITE_CONFIG.maps_embed_url;
  }
  const clean = url.trim();
  // Valid embed URL formats
  if (clean.includes('/maps/embed') || clean.includes('output=embed')) {
    return clean;
  }
  // If user pasted a search query link like https://maps.google.com/?q=...
  if (clean.includes('google.com/maps') && clean.includes('q=')) {
    try {
      const parsed = new URL(clean);
      const q = parsed.searchParams.get('q');
      if (q) {
        return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
      }
    } catch {}
  }
  // Default fallback to Le Bardo Home Showroom embed
  return DEFAULT_SITE_CONFIG.maps_embed_url;
}

