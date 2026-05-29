import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getJersey, jerseys } from "@/data/jerseys";
import { JerseyProductClient } from "./JerseyProductClient";

type JerseyProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return jerseys.map((jersey) => ({
    slug: jersey.slug,
  }));
}

export async function generateMetadata({
  params,
}: JerseyProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const jersey = getJersey(slug);

  if (!jersey) {
    return {
      title: "Jersey not found",
    };
  }

  return {
    title: jersey.name,
    description: jersey.description,
  };
}

export default async function JerseyProductPage({ params }: JerseyProductPageProps) {
  const { slug } = await params;
  const jersey = getJersey(slug);

  if (!jersey) {
    notFound();
  }

  return <JerseyProductClient jersey={jersey} />;
}
