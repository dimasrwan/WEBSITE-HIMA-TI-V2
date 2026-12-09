import type { Metadata } from "next";
import { ContactExperience } from "@/components/contact/ContactExperience";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Informasi kontak resmi, sekretariat, dan kolaborasi HIMA-TI Fakultas Sains dan Teknologi UIN Ar-Raniry Banda Aceh.",
};

export default function ContactPage() {
  return <ContactExperience />;
}
