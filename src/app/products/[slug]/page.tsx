/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck, Truck } from "lucide-react";
import { connectDB } from "@/lib/mongodb";
import { Product, IProduct } from "@/models/Product";
import Container from "@/components/layout/Container";
import AddToCartButton from "@/components/products/AddToCartButton";

export const dynamic = "force-dynamic";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await connectDB();

  const doc = await Product.findOne({ slug }).lean();
  if (!doc) notFound();

  const product: IProduct = JSON.parse(JSON.stringify(doc));
  const finalPrice = product.discountPrice ?? product.price;

  return (
    <Container className="py-6 xs:py-8 md:py-12">
      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 text-xs xs:text-sm font-medium text-brand-subtext hover:text-brand-primary mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start bg-brand-surface border border-brand-border rounded-3xl p-4 xs:p-6 lg:p-8 shadow-xs">
        {/* Product Image */}
        <div className="lg:col-span-6">
          <div className="aspect-square rounded-2xl overflow-hidden bg-brand-muted border border-brand-border">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:col-span-6 space-y-4 xs:space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-brand-muted text-brand-primary text-xs font-semibold px-3 py-1 rounded-full">
              {product.category}
            </span>
            <span className="bg-emerald-50 text-brand-secondary text-xs font-semibold px-3 py-1 rounded-full">
              Age: {product.ageGroup}
            </span>
          </div>

          <h1 className="text-xl xs:text-2xl md:text-3xl font-bold text-brand-text leading-snug">
            {product.name}
          </h1>

          <div className="flex items-baseline gap-3 pt-1">
            <span className="text-2xl xs:text-3xl font-bold text-brand-primary">
              ৳{finalPrice}
            </span>
            {product.discountPrice && (
              <span className="text-sm xs:text-base text-brand-subtext line-through">
                ৳{product.price}
              </span>
            )}
          </div>

          <p className="text-xs xs:text-sm text-brand-subtext leading-relaxed border-t border-brand-border pt-4">
            {product.description}
          </p>

          <div className="text-xs xs:text-sm">
            <span className="font-semibold text-brand-text">Availability: </span>
            {product.stock > 0 ? (
              <span className="text-brand-secondary font-medium">
                In Stock ({product.stock} available)
              </span>
            ) : (
              <span className="text-red-500 font-medium">Out of Stock</span>
            )}
          </div>

          <div className="pt-2">
            <AddToCartButton product={product} />
          </div>

          {/* Safety & Delivery Notes */}
          <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 pt-4 border-t border-brand-border">
            <div className="flex items-center gap-2.5 bg-brand-bg p-3 rounded-xl border border-brand-border">
              <ShieldCheck className="w-5 h-5 text-brand-secondary shrink-0" />
              <span className="text-xs text-brand-text font-medium">
                Baby-Safe Material
              </span>
            </div>
            <div className="flex items-center gap-2.5 bg-brand-bg p-3 rounded-xl border border-brand-border">
              <Truck className="w-5 h-5 text-brand-primary shrink-0" />
              <span className="text-xs text-brand-text font-medium">
                Cash on Delivery Available
              </span>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}