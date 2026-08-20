import fs from "fs";
import path from "path";
import readingTime from "reading-time";

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: "Drone & 3D Modeling" | "Digital Twins" | "VR Training" | "AR Visualization";
  image: string;
}

export const POSTS: PostMeta[] = [
  {
    slug: "how-accurate-are-drone-roof-measurements",
    title: "How Accurate Are Drone Roof Measurements, Really?",
    description:
      "Aerial measurement reports are widely used for roofing estimates — here's what drives their accuracy, and where they still fall short of a physical inspection.",
    date: "2026-07-14",
    category: "Drone & 3D Modeling",
    image: "/images/drone-closeup-flight.jpg",
  },
  {
    slug: "digital-twin-vs-traditional-roof-inspection",
    title: "Digital Twin vs. Traditional Roof Inspection: What's the Difference?",
    description:
      "A digital twin isn't just a fancier photo. Here's what separates a persistent 3D record from a one-time inspection report.",
    date: "2026-07-21",
    category: "Digital Twins",
    image: "/images/roof-plan-to-model.jpg",
  },
  {
    slug: "vr-training-changing-how-roofers-learn",
    title: "Why VR Training Is Changing How Roofers Learn the Trade",
    description:
      "Immersive training lets new roofers practice technique and safety scenarios before they ever climb a real roof — here's how it's actually being used today.",
    date: "2026-07-28",
    category: "VR Training",
    image: "/images/contractor-training-session.jpg",
  },
  {
    slug: "ar-damage-visualization-insurance-claims",
    title: "AR Damage Visualization: How Adjusters and Contractors Will Use It",
    description:
      "Augmented reality damage overlays are still an early-stage technology — here's what's real today and where the category is headed.",
    date: "2026-08-04",
    category: "AR Visualization",
    image: "/images/roof-inspection-closeup.jpg",
  },
];

const postsDirectory = path.join(process.cwd(), "src/content/posts");

export function getAllPosts() {
  return [...POSTS].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostMeta(slug: string): PostMeta | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function getReadTime(slug: string): string {
  try {
    const filePath = path.join(postsDirectory, `${slug}.mdx`);
    const content = fs.readFileSync(filePath, "utf8");
    return readingTime(content).text;
  } catch {
    return "5 min read";
  }
}
