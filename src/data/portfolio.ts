// Edit this file to update the portfolio content.
export const profile = {
  name: "Clint",
  location: "Philippines",
  pitch: "I make content that feels real.",
  bio: "Authentic, scroll-stopping short videos for brands in study, skincare, tech, pets and travel.",
  email: "clintmamuri.ugc@gmail.com",
  niches: ["Study & Productivity", "Skincare", "Tech Finds", "Pet Tips", "Travel"],
};

// Add a `logo` (imported image) per brand; without one, the name shows as a wordmark.
import astraLogo from "@/assets/brands/astra.png";
import catsofbgcLogo from "@/assets/brands/catsofbgc.png";
import luxeorganixLogo from "@/assets/brands/luxeorganix.png";
import shopeeLogo from "@/assets/brands/shopee.png";
import tigerbalmLogo from "@/assets/brands/tigerbalm.png";
import tiktokLogo from "@/assets/brands/tiktok.png";
import yopeLogo from "@/assets/brands/yope.png";

export const brands: { name: string; type: string; logo?: string }[] = [
  { name: "Astra AI", type: "Study app", logo: astraLogo },
  { name: "Luscious Recipe", type: "Pet treats" },
  { name: "Shopee PH", type: "E-commerce", logo: shopeeLogo },
  { name: "Tiger Balm Philippines", type: "Wellness", logo: tigerbalmLogo },
  { name: "Luxe Organix", type: "Skincare", logo: luxeorganixLogo },
  { name: "Veravit", type: "Pet nutrition" },
  { name: "TikTok Philippines", type: "Social platform", logo: tiktokLogo },
  { name: "Cats of BGC", type: "Pet community", logo: catsofbgcLogo },
  { name: "Easy Scoop", type: "Ice cream" },
  { name: "Yope", type: "Skincare", logo: yopeLogo },
];

// Add `src` (uploaded MP4) and optional `link` (original post) to each video.
export const videos: { title: string; brand: string; src?: string; poster?: string; link?: string }[] = [
  { title: "Testimonial", brand: "Astra AI" },
  { title: "App demo", brand: "Astra AI" },
  { title: "Study with me", brand: "Astra AI" },
];

export const socials = [
  { label: "TikTok", handle: "@clint.ugc", href: "https://www.tiktok.com/@clint.ugc" },
  { label: "Instagram", handle: "@clint.ugc", href: "https://www.instagram.com/clint.ugc" },
  { label: "Facebook", handle: "clint.ugc", href: "https://www.facebook.com/clint.ugc" },
];
