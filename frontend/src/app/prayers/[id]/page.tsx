import { notFound } from "next/navigation";
import PrayerDetailClient from "./PrayerDetailClient";
import { fetchSupplicationById } from "@/services/api";
interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PrayerDetailPage({ params }: PageProps) {
  const { id } = await params;
  try {
    const prayer = await fetchSupplicationById(parseInt(id));
    return <PrayerDetailClient prayer={prayer} />;
  } catch (error) {
    notFound();
  }
}
