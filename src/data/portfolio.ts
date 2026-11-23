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
export const brands: { name: string; type: string; logo?: string }[] = [
  { name: "Astra AI", type: "Study app campaign" },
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
