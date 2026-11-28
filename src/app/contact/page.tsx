import type { Metadata } from "next";
import { ContactPage } from "../../components/pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Creative, a creative agency in California. Working with businesses across the United States.",
};

export default function Page() {
  return <ContactPage />;
}
