import type { Metadata } from "next";
import { ContactMain } from "@/components/contact/ContactMain";
import { PartnerCards } from "@/components/contact/PartnerCards";
import { OperationalCenter } from "@/components/contact/OperationalCenter";
import { contactPage } from "@/lib/contact-pages";

export const metadata: Metadata = {
  title: contactPage.meta.title,
  description: contactPage.meta.description,
};

export default function Contato() {
  return (
    <>
      <ContactMain />
      <PartnerCards />
      <OperationalCenter />
    </>
  );
}
