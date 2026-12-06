// Edit this file to update the portfolio content.
export const profile = {
  name: "Clint",
  footerName: "UGC by Clint",
  location: "Philippines",
  pitch: "I make content that feels real.",
  bio: "Everyday-life videos that make brands feel like a friend's recommendation.",
  email: "clintmamuri.ugc@gmail.com",
  availability: "Available for collaborations",
  bookingUrl: "https://cal.com/clint-dawfej/15min",
  replyTime: "Usually replies within 24 hours",
  // Countries visited; `current: true` marks where Clint is now.
  countries: [
    { name: "Malaysia", code: "my" },
    { name: "Philippines", code: "ph", current: true },
    { name: "Vietnam", code: "vn" },
    { name: "Hong Kong", code: "hk" },
    { name: "Macau", code: "mo" },
    { name: "Taiwan", code: "tw" },
    { name: "Thailand", code: "th" },
  ] as { name: string; code: string; current?: boolean }[],
  niches: ["Skincare", "Tech", "Pet Care", "Travel", "Lifestyle", "Gaming"],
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

import tigerBalmVideo from "@/assets/videos/tiger_balm.mp4.asset.json";
import tigerBalmPoster from "@/assets/videos/tiger_balm.jpg.asset.json";
import astraVideoOne from "@/assets/videos/astra_ai_video_1.mp4.asset.json";
import astraPosterOne from "@/assets/videos/astra_ai_video_1.jpg.asset.json";
import astraVideoTwo from "@/assets/videos/astra_ai_video_2.mp4.asset.json";
import astraPosterTwo from "@/assets/videos/astra_ai_video_2.jpg.asset.json";
import scratcherVideo from "@/assets/videos/diy_cat_scratcher.mp4.asset.json";
import scratcherPoster from "@/assets/videos/diy_cat_scratcher.jpg.asset.json";
import litterBoxVideo from "@/assets/videos/stainless_litter_box.mp4.asset.json";
import litterBoxPoster from "@/assets/videos/stainless_litter_box.jpg.asset.json";
import wetFoodVideo from "@/assets/videos/cat_wet_food.mp4.asset.json";
import wetFoodPoster from "@/assets/videos/cat_wet_food.jpg.asset.json";

// Uploads and TikTok picks are displayed by descending recorded views.
export type FeaturedVideo = {
  id: string;
  title: string;
  brand: string;
  shareUrl: string;
  cover?: string;
  views?: number;
};

// Rounded view labels: 2800 -> "2.8k", 144000 -> "144k", 290251 -> "290.3k".
export function formatViews(views: number): string {
  const round = (value: number) => {
    const fixed = value.toFixed(1);
    return fixed.endsWith(".0") ? fixed.slice(0, -2) : fixed;
  };
  if (views >= 1_000_000) return `${round(views / 1_000_000)}M`;
  if (views >= 1_000) return `${round(views / 1_000)}k`;
  return String(views);
}

export type UploadedVideo = FeaturedVideo & {
  source: "upload";
  videoUrl: string;
  originalPlatform: "Instagram" | "Facebook" | "TikTok";
};

const featuredVideos: (UploadedVideo | (FeaturedVideo & { source: "tiktok" }))[] = [
  {
    source: "upload",
    id: "tiger-balm",
    title: "Tiger Balm",
    brand: "Tiger Balm Philippines",
    views: 2800,
    videoUrl: tigerBalmVideo.url,
    cover: tigerBalmPoster.url,
    shareUrl: "https://www.instagram.com/p/Df61l82yE58/?hl=en",
    originalPlatform: "Instagram",
  },
  {
    source: "upload",
    id: "astra-ai-1",
    title: "Astra AI · Video 1",
    brand: "Astra AI",
    views: 144000,
    videoUrl: astraVideoOne.url,
    cover: astraPosterOne.url,
    shareUrl: "https://www.instagram.com/reel/De6JhsuS753/?hl=en",
    originalPlatform: "Instagram",
  },
  {
    source: "upload",
    id: "astra-ai-2",
    title: "Astra AI · Video 2",
    brand: "Astra AI",
    views: 179000,
    videoUrl: astraVideoTwo.url,
    cover: astraPosterTwo.url,
    shareUrl: "https://www.facebook.com/reel/1657005096028343",
    originalPlatform: "Facebook",
  },
  {
    source: "upload",
    id: "7692637748624280853",
    title: "Huge upgrade for my cat",
    brand: "Pet Tips",
    views: 74845,
    videoUrl: litterBoxVideo.url,
    cover: litterBoxPoster.url,
    originalPlatform: "TikTok",
    shareUrl: "https://www.tiktok.com/@clint.ugc/video/7692637748624280853",
  },
  {
    source: "upload",
    id: "7692657785661656341",
    title: "High quality wet food for all cat ages",
    brand: "Pet Tips",
    views: 26051,
    videoUrl: wetFoodVideo.url,
    cover: wetFoodPoster.url,
    originalPlatform: "TikTok",
    shareUrl: "https://www.tiktok.com/@clint.ugc/video/7692657785661656341",
  },
  {
    source: "upload",
    id: "7533052619539959047",
    title: "DIY Cat Scratcher",
    brand: "Pet Tips",
    views: 290251,
    videoUrl: scratcherVideo.url,
    cover: scratcherPoster.url,
    originalPlatform: "TikTok",
    shareUrl: "https://www.tiktok.com/@clint.ugc/video/7533052619539959047",
  },
];

export const videos = [...featuredVideos].sort((a, b) => (b.views ?? -1) - (a.views ?? -1));

// Follower counts per platform — update these as they grow.
export const socials = [
  { label: "TikTok", handle: "@clint.ugc", href: "https://www.tiktok.com/@clint.ugc", followers: 1200 },
  { label: "Instagram", handle: "@clint.ugc", href: "https://www.instagram.com/clint.ugc", followers: 379 },
  { label: "Facebook", handle: "clint.ugc", href: "https://www.facebook.com/clint.ugc", followers: 4700 },
];

// Direct messaging links. No follower counts, so they stay out of `socials`.
export const messengers = [
  { label: "WhatsApp", href: "https://wa.me/message/TDBFVB3XCSOAF1" },
  { label: "Viber", href: "https://viber.me/639177367240" },
];

// Lifetime views per platform. TikTok is summed from all videos on the account
// (last counted Nov 2026); Instagram and Facebook are self-reported totals.
export const platformViews = {
  tiktok: 955622,
  instagram: 269000,
  facebook: 1300000,
};

// Lifetime video counts per platform. TikTok is the full account count
// (last counted Nov 2026); Instagram and Facebook are self-reported totals.
export const platformVideos = {
  tiktok: 142,
  instagram: 71,
  facebook: 61,
};

// Summary stats shown in the intro.
export const stats = {
  totalViews: platformViews.tiktok + platformViews.instagram + platformViews.facebook,
  totalFollowers: socials.reduce((sum, s) => sum + s.followers, 0),
  brandCount: brands.length,
  videoCount: platformVideos.tiktok + platformVideos.instagram + platformVideos.facebook,
};
