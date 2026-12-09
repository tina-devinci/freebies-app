import type { Metadata } from "next";
import { AccountPage } from "@/components/AccountPage";

export const metadata: Metadata = {
  title: "Mon compte — Freebies Paris",
  description: "Tes tickets à venir, tes alertes et les freebies déjà récupérés.",
};

export default function MyAccountPage() {
  return <AccountPage />;
}
