import type { Metadata } from "next";
import { CaseStudiesPage } from "../../components/pages/CaseStudiesPage";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Brand, social and web work by Creative, a creative agency in California.",
};

export default function Page() {
  return <CaseStudiesPage />;
}
