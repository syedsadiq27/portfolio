// Edit everything about you in one place.

export type NavItem =
  | { label: string; href: string; external?: boolean }
  | {
    label: string;
    children: { label: string; href: string; external?: boolean }[];
  };

export type SocialPlatform =
  | "email"
  | "twitter"
  | "linkedin"
  | "substack"
  | "facebook"
  | "instagram"
  | "github";

export type SocialLink = {
  platform: SocialPlatform;
  handle: string;
  href?: string;
};

export const site = {
  name: "Syed Sadiq",
  description: "Software engineer, builder, and curious explorer of how things work.",
  tagline: "Software engineer, builder, and curious explorer of how things work.",
  email: "mailme.syedsadiq@gmail.com",
  url: "https://example.com", // your site's address once it's live (used in the RSS feed)
  showDrafts: false, // list unpublished draft posts on the Blogs page
  photo: "/profile.jpg",
  nav: [
    { label: "Blogs", href: "/blogs" },
    { label: "Projects", href: "/projects" },
    { label: "Experiments", href: "/experiments" },
    { label: "Books", href: "/books" },
    {
      label: "Beyond Tech",
      children: [
        { label: "Photography", href: "/beyond-tech/photography" },
        { label: "Travel", href: "/beyond-tech/travel" },
        { label: "Poetry", href: "/beyond-tech/poetry" },
        { label: "100 Things in This Lifetime", href: "/bucket-list" },
        { label: "The Idea Graveyard", href: "/idea-graveyard" },
      ],
    },
  ] as NavItem[],
  socials: [
    { platform: "email", handle: "mailme.syedsadiq@gmail.com", href: "mailto:mailme.syedsadiq@gmail.com" },
    { platform: "linkedin", handle: "syed-sadiq", href: "https://www.linkedin.com/in/syed-sadiq-0952ab8a/" },
    { platform: "github", handle: "syedsadiq27", href: "https://github.com/syedsadiq27" },
    { platform: "instagram", handle: "syedsadiq__", href: "https://www.instagram.com/syedsadiq__/" },
    // Add these back when you have them:
    // { platform: "twitter", handle: "yourhandle", href: "https://x.com/yourhandle" },
    // { platform: "substack", handle: "yourhandle", href: "https://yourhandle.substack.com/" },
    // { platform: "facebook", handle: "yourhandle", href: "https://facebook.com/yourhandle" },
  ] as SocialLink[],
};
