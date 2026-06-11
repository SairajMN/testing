export interface Session {
  id: string;
  title: string;
  description: string;
  instructor: { name: string; avatarInitials: string; color: string };
  scheduledAt: string;
  durationMins: number;
  category: string;
  isLive: boolean;
  thumbnailGradient: [string, string];
}

export const sessions: Session[] = [
  {
    id: "1",
    title: "Build an AI-Powered Job Application Engine",
    description:
      "Scrapes job listings, tailors resumes, auto-sends applications",
    instructor: { name: "Arjun Mehta", avatarInitials: "AM", color: "#6C3CE1" },
    scheduledAt: "2025-06-12T15:00:00Z",
    durationMins: 90,
    category: "AI/ML",
    isLive: true,
    thumbnailGradient: ["#1a0533", "#0d0d0d"],
  },
  {
    id: "2",
    title: "Full Stack SaaS Dashboard from Scratch",
    description: "Next.js 14, Prisma, Stripe, and Vercel deployment",
    instructor: { name: "Priya Sharma", avatarInitials: "PS", color: "#0EA5E9" },
    scheduledAt: "2025-06-14T18:00:00Z",
    durationMins: 120,
    category: "Full Stack",
    isLive: false,
    thumbnailGradient: ["#0c1a2e", "#0d0d0d"],
  },
  {
    id: "3",
    title: "DSA for Product-Based Companies",
    description:
      "Trees, graphs, DP — live problem solving with Google patterns",
    instructor: { name: "Ravi Kumar", avatarInitials: "RK", color: "#F59E0B" },
    scheduledAt: "2025-06-15T10:00:00Z",
    durationMins: 75,
    category: "DSA",
    isLive: false,
    thumbnailGradient: ["#2a1500", "#0d0d0d"],
  },
  {
    id: "4",
    title: "System Design: Design Twitter's Feed at Scale",
    description:
      "Caching, CDN, message queues, database sharding",
    instructor: { name: "Neha Gupta", avatarInitials: "NG", color: "#EF4444" },
    scheduledAt: "2025-06-11T14:00:00Z",
    durationMins: 90,
    category: "System Design",
    isLive: true,
    thumbnailGradient: ["#1a0a0a", "#0d0d0d"],
  },
  {
    id: "5",
    title: "Data Science Pipeline with Python & Pandas",
    description: "EDA, feature engineering, model training end-to-end",
    instructor: { name: "Vikram Patel", avatarInitials: "VP", color: "#10B981" },
    scheduledAt: "2025-06-16T16:00:00Z",
    durationMins: 105,
    category: "Data Science",
    isLive: false,
    thumbnailGradient: ["#001a12", "#0d0d0d"],
  },
  {
    id: "6",
    title: "Resume & Portfolio Review — Live Feedback",
    description:
      "Real-time feedback on resumes from Masai placement team",
    instructor: { name: "Ananya Reddy", avatarInitials: "AR", color: "#EC4899" },
    scheduledAt: "2025-06-17T11:00:00Z",
    durationMins: 60,
    category: "Career",
    isLive: false,
    thumbnailGradient: ["#1a0a1a", "#0d0d0d"],
  },
];