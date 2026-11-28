import type { Metadata } from "next";
import { HomePage } from "../components/pages/HomePage";

export const metadata: Metadata = {
  title: "Creative — A Creative Agency",
  description:
    "Creative is a boutique digital marketing and branding agency in California. Brand identity, social media content, video and websites for businesses across the United States.",
};

export default function Page() {
  return <HomePage />;
}
