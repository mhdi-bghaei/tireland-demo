import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/product-detail-view";
import { SITE_INFO } from "@/data/site";
import { TIRES, getProductBySlug } from "@/data/tires";
import { SITE_URL, assetPath } from "@/lib/paths";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return TIRES.map((tire) => ({ slug: tire.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "محصول یافت نشد" };
  }

  return {
    title: product.title,
    description: `${product.shortDescription} موجود در ${product.variants.length} سایز همراه با ضمانت اصالت در ${SITE_INFO.name}.`,
    openGraph: {
      title: `${product.title} | ${SITE_INFO.name}`,
      description: product.shortDescription,
      images: [{ url: assetPath(product.image), width: 800, height: 800 }],
    },
  };
}

export default async function TireDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = TIRES.filter((t) => t.id !== product.id)
    .sort((a, b) => {
      const scoreA =
        (a.season === product.season ? 2 : 0) +
        (a.category === product.category ? 2 : 0);
      const scoreB =
        (b.season === product.season ? 2 : 0) +
        (b.category === product.category ? 2 : 0);
      return scoreB - scoreA;
    })
    .slice(0, 4);

  const prices = product.variants.map((v) => v.price);
  const lowPriceIrr = Math.min(...prices) * 10;
  const highPriceIrr = Math.max(...prices) * 10;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    brand: { "@type": "Brand", name: product.brandEn },
    description: product.description,
    image: `${SITE_URL}${product.image}`,
    sku: product.id,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "IRR",
      lowPrice: lowPriceIrr,
      highPrice: highPriceIrr,
      offerCount: product.variants.length,
      availability: "https://schema.org/InStock",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "خانه", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "فروشگاه لاستیک",
        item: `${SITE_URL}/tires/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.title,
        item: `${SITE_URL}/tires/${product.slug}/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductDetailView product={product} related={related} />
    </>
  );
}