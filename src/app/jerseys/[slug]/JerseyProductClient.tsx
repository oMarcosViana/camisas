"use client";

import Link from "next/link";
import { ArrowLeft, Check, Minus, Plus, Ruler, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { useMemo, useState } from "react";
import { jerseyFits, jerseySizes, type JerseyProduct } from "@/data/jerseys";
import { useWorldwide, WorldwideLoading } from "@/hooks/useWorldwide";

type JerseyProductClientProps = {
  jersey: JerseyProduct;
};

export function JerseyProductClient({ jersey }: JerseyProductClientProps) {
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedFit, setSelectedFit] = useState("Men");
  const [quantity, setQuantity] = useState(1);
  const worldwide = useWorldwide();

  const sku = useMemo(
    () =>
      `${jersey.federation.slice(0, 3).toUpperCase()}-26-${selectedFit.slice(0, 1).toUpperCase()}-${selectedSize}`,
    [jersey.federation, selectedFit, selectedSize],
  );
  const checkoutUrl = useMemo(
    () => worldwide.getCheckoutUrl(jersey.slug).replace(/:(\d+)(?=([?#].*)?$)/, `:${quantity}`),
    [jersey.slug, quantity, worldwide],
  );

  if (!worldwide.ready) {
    return <WorldwideLoading />;
  }

  return (
    <main className="min-h-screen bg-[#eef3fb] text-[#061226]">
      <section className="bg-[#304DFE] text-white">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-0">
          <Link
            className="inline-flex items-center gap-2 text-[12px] font-black uppercase tracking-[0.18em] text-white"
            href="/jerseys"
          >
            <ArrowLeft size={16} />
            Official Store
          </Link>
          <div className="flex items-center gap-4">
            <img
              alt="FIFA World Cup 2026"
              className="h-12 w-auto"
              src="/logofifa.svg"
            />
            <span className="h-8 w-px bg-white/30" />
            <img
              alt="Visa and Coca-Cola"
              className="h-auto w-[126px] sm:w-[152px]"
              src="/visacoca.svg"
            />
          </div>
        </div>
      </section>

      <section className="px-5 py-7 sm:px-8 sm:py-12">
        <div className="mx-auto grid max-w-[1180px] gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="overflow-hidden rounded-[8px] border border-[#dfe7f3] bg-white">
            <div className="relative flex min-h-[420px] items-center justify-center bg-[#f8faff] p-8 sm:min-h-[610px]">
              <img
                alt={jersey.name}
                className="max-h-[520px] w-auto max-w-full object-contain"
                src={jersey.image}
              />
            </div>
          </div>

          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.24em] text-[#304DFE]">
              {jersey.brand} football shirt
            </p>
            <h1 className="font-title mt-4 text-[70px] uppercase leading-[0.82] text-[#021126] sm:text-[104px]">
              {jersey.name}
            </h1>
            <div className="mt-5 flex items-end gap-4">
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#304DFE]">
                  {worldwide.t("sale")}
                </p>
                <p className="font-title mt-1 text-[56px] leading-none text-[#021126]">
                  {worldwide.productPrice(jersey.slug, jersey.price)}
                </p>
              </div>
              <p className="pb-2 text-[18px] font-black text-[#8993a3] line-through">
                {worldwide.productOldPrice(jersey.slug, jersey.originalPrice)}
              </p>
            </div>

            <div className="mt-6 rounded-[8px] border border-[#dfe7f3] bg-white p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#dfe7f3] px-4 py-2 text-[12px] font-black uppercase tracking-[0.18em] text-[#657184]">
                  SKU {sku}
                </span>
              </div>

              <p className="mt-6 text-[16px] font-bold leading-relaxed text-[#536176]">
                {jersey.description}
              </p>
              <p className="mt-4 text-[15px] font-semibold leading-relaxed text-[#657184]">
                {jersey.story}
              </p>

              <div className="mt-8 border-t border-[#e6edf6] pt-7">
                <div className="flex items-center justify-between gap-4">
                  <label className="flex items-center gap-2 text-[12px] font-black uppercase tracking-[0.2em] text-[#021126]">
                  <Ruler size={17} />
                    {worldwide.t("size")}
                  </label>
                  <span className="text-[12px] font-bold text-[#657184]">
                    {worldwide.t("sizing")}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-7">
                  {jerseySizes.map((size) => {
                    const selected = selectedSize === size;

                    return (
                      <button
                        className={
                          selected
                            ? "h-12 rounded-[8px] bg-[#304DFE] text-sm font-black text-white"
                            : "h-12 rounded-[8px] border border-[#dfe7f3] bg-[#f8faff] text-sm font-black text-[#021126] transition hover:border-[#304DFE]"
                        }
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        type="button"
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7">
                <p className="text-[12px] font-black uppercase tracking-[0.2em] text-[#021126]">
                  {worldwide.t("fit")}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {jerseyFits.map((fit) => {
                    const selected = selectedFit === fit;

                    return (
                      <button
                        className={
                          selected
                            ? "flex h-13 items-center justify-center gap-2 rounded-[8px] bg-[#021126] text-sm font-black text-white"
                            : "flex h-13 items-center justify-center gap-2 rounded-[8px] border border-[#dfe7f3] bg-[#f8faff] text-sm font-black text-[#021126] transition hover:border-[#304DFE]"
                        }
                        key={fit}
                        onClick={() => setSelectedFit(fit)}
                        type="button"
                      >
                        {selected ? <Check size={16} /> : null}
                        {fit}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7">
                <p className="text-[12px] font-black uppercase tracking-[0.2em] text-[#021126]">
                  {worldwide.t("quantity")}
                </p>
                <div className="mt-4 inline-flex items-center rounded-[8px] border border-[#dfe7f3] bg-[#f8faff] p-1">
                  <button
                    aria-label="Decrease quantity"
                    className="flex h-11 w-11 items-center justify-center rounded-[7px] text-[#304DFE] transition hover:bg-white"
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                    type="button"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="flex h-11 w-12 items-center justify-center text-lg font-black text-[#021126]">
                    {quantity}
                  </span>
                  <button
                    aria-label="Increase quantity"
                    className="flex h-11 w-11 items-center justify-center rounded-[7px] text-[#304DFE] transition hover:bg-white"
                    onClick={() => setQuantity((value) => Math.min(3, value + 1))}
                    type="button"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-3">
                <div className="rounded-[8px] bg-[#f4f7fc] p-3 sm:p-4">
                  <ShieldCheck className="text-[#304DFE]" size={20} />
                  <p className="mt-3 text-[9px] font-black uppercase leading-tight tracking-[0.1em] text-[#021126] sm:text-[12px] sm:tracking-[0.16em]">
                    {worldwide.t("licensed")}
                  </p>
                </div>
                <div className="rounded-[8px] bg-[#f4f7fc] p-3 sm:p-4">
                  <Truck className="text-[#304DFE]" size={20} />
                  <p className="mt-3 text-[9px] font-black uppercase leading-tight tracking-[0.1em] text-[#021126] sm:text-[12px] sm:tracking-[0.16em]">
                    {worldwide.t("dispatch")}
                  </p>
                </div>
                <div className="rounded-[8px] bg-[#f4f7fc] p-3 sm:p-4">
                  <Ruler className="text-[#304DFE]" size={20} />
                  <p className="mt-3 text-[9px] font-black uppercase leading-tight tracking-[0.1em] text-[#021126] sm:text-[12px] sm:tracking-[0.16em]">
                    {worldwide.t("easySizing")}
                  </p>
                </div>
              </div>

              <a
                className="mt-8 flex h-14 w-full items-center justify-center gap-3 rounded-full bg-[#304DFE] text-[13px] font-black uppercase tracking-[0.18em] text-white transition hover:bg-[#223ce0]"
                href={checkoutUrl}
                referrerPolicy="no-referrer"
                rel="noreferrer"
              >
                <ShoppingBag size={18} />
                {worldwide.t("buyNow")}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
