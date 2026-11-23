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
import astraLogo from "@/assets/brands/astra-ai.png.asset.json";
import lusciousLogo from "@/assets/brands/luscious-recipe.png.asset.json";
import veravitLogo from "@/assets/brands/veravit.png.asset.json";
import easyScoopLogo from "@/assets/brands/easy-scoop.png.asset.json";
import catsofbgcLogo from "@/assets/brands/catsofbgc.png";
import luxeorganixLogo from "@/assets/brands/luxe-organix-wordmark.png.asset.json";
import shopeeLogo from "@/assets/brands/shopee.png";
import tigerbalmLogo from "@/assets/brands/tigerbalm.png";
import tiktokLogo from "@/assets/brands/tiktok.svg.asset.json";
import yopeLogo from "@/assets/brands/yope.svg.asset.json";

export const brands: { name: string; type: string; logo?: string }[] = [
  { name: "Astra AI", type: "AI Study App", logo: astraLogo.url },
  { name: "Luscious Recipe", type: "Pet Food and Treats", logo: lusciousLogo.url },
  { name: "Shopee PH", type: "E-commerce", logo: shopeeLogo },
  { name: "Tiger Balm Philippines", type: "Wellness", logo: tigerbalmLogo },
  { name: "Luxe Organix", type: "Skincare", logo: luxeorganixLogo.url },
  { name: "Veravit", type: "Pet Care", logo: veravitLogo.url },
  { name: "TikTok Philippines", type: "Social platform", logo: tiktokLogo.url },
  { name: "Cats of BGC", type: "Pet community", logo: catsofbgcLogo },
  { name: "Easy Scoop", type: "Cat Litter", logo: easyScoopLogo.url },
  { name: "Yope", type: "Social Media", logo: yopeLogo.url },
];

// Featured TikTok videos. To change the lineup, swap entries here —
// `id` is the TikTok video ID from the video's URL. Order = display order.
export type FeaturedVideo = {
  id: string;
  title: string;
  brand: string;
  shareUrl: string;
  cover?: string;
};

export const videos: FeaturedVideo[] = [
  {
    id: "7692637748624280853",
    title: "Huge upgrade for my cat",
    brand: "Pet Tips",
    shareUrl: "https://www.tiktok.com/@clint.ugc/video/7692637748624280853",
  },
];

export const socials = [
  { label: "TikTok", handle: "@clint.ugc", href: "https://www.tiktok.com/@clint.ugc" },
  { label: "Instagram", handle: "@clint.ugc", href: "https://www.instagram.com/clint.ugc" },
  { label: "Facebook", handle: "clint.ugc", href: "https://www.facebook.com/clint.ugc" },
];
