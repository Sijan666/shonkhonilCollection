import { notFound } from "next/navigation";
import ProductDetailView from "@/components/product/ProductDetailView";
import {
  getProductBySlug,
  getProductGallery,
  getProductRichDetails,
  getRelatedProducts,
  SHOP_PRODUCTS,
} from "@/components/shop/shopData";

export function generateStaticParams() {
  return SHOP_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Design Not Found — Shonkhonil",
      description:
        "The requested couture piece could not be found in our current collection.",
    };
  }

  return {
    title: `${product.title} — Shonkhonil`,
    description: product.description,
  };
}

export default async function ProductDetailsPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const gallery = getProductGallery(product);
  const details = getProductRichDetails(product);
  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <ProductDetailView
      details={details}
      gallery={gallery}
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}
