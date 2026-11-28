import type { Metadata } from "next";
import { LegalPage } from "../../components/pages/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
};

export default function Page() {
  return <LegalPage kind="terms" />;
}
