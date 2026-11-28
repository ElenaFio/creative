import type { Metadata } from "next";
import { ServicesPage } from "../../components/pages/ServicesPage";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Brand identity, social media content, video and web design from Creative, a creative agency in California.",
};

export default function Page() {
  return <ServicesPage />;
}
