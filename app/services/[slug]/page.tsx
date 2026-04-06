import { notFound } from "next/navigation"
import { Metadata } from "next"
import { services } from "@/lib/services-data"
import { ServiceDetail } from "@/components/service-detail"

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = services.find(s => s.slug === slug)

  if (!service) {
    return {
      title: "Service Not Found"
    }
  }

  return {
    title: `${service.title} | My Services`,
    description: service.description,
  }
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params
  const service = services.find(s => s.slug === slug)

  if (!service) {
    notFound()
  }

  const { icon, ...serviceData } = service

  return <ServiceDetail service={serviceData} />
}