"use client";

import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { jerseys } from "@/data/jerseys";
import { useWorldwide, WorldwideLoading } from "@/hooks/useWorldwide";

export function JerseysStoreClient() {
  const [query, setQuery] = useState("");
  const worldwide = useWorldwide();

  const filteredJerseys = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return jerseys;
    }

    return jerseys.filter((jersey) =>
      [jersey.federation, jersey.name, jersey.brand, jersey.kit]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [query]);

  if (!worldwide.ready) {
    return <WorldwideLoading />;
  }

  return (
    <main className="min-h-screen bg-[#eef3fb] text-[#061226]">
      <section className="bg-[#304DFE] text-white">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-0">
          <Link className="flex items-center gap-3" href="/jerseys">
            <img
              alt="FIFA World Cup 2026"
              className="h-12 w-auto"
              src="/logofifa.svg"
            />
            <span>
              <span className="font-title block text-[30px] uppercase leading-none text-white">
                Official Store
              </span>
              <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-white/70">
                World Cup 2026
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <img
              alt="Visa and Coca-Cola"
              className="h-auto w-[126px] sm:w-[152px]"
              src="/visacoca.svg"
            />
          </div>
        </div>
      </section>

      <section className="px-5 py-7 sm:px-8 sm:py-10">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-5 rounded-[8px] border border-[#dfe7f3] bg-white p-3">
            <div className="flex items-center gap-3 rounded-[8px] bg-[#f8faff] px-4 py-2 text-[#061226]">
              <Search className="shrink-0 text-[#304DFE]" size={18} />
              <input
                className="h-8 w-full border-0 bg-transparent text-[15px] font-bold outline-none placeholder:text-[#7d8796]"
                onChange={(event) => setQuery(event.target.value)}
                aria-label={worldwide.t("searchPlaceholder")}
                placeholder={worldwide.t("searchPlaceholder")}
                type="search"
                value={query}
              />
              <SlidersHorizontal className="hidden shrink-0 text-[#7d8796] sm:block" size={17} />
            </div>
          </div>

          <div className="mb-5 flex items-center justify-between gap-4">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#304DFE]">
              {filteredJerseys.length} {worldwide.t("jerseys")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {filteredJerseys.map((jersey) => (
              <Link
                className="group overflow-hidden rounded-[8px] border border-[#dfe7f3] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#304DFE]"
                href={`/jerseys/${jersey.slug}`}
                key={jersey.slug}
              >
                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#f8faff]">
                  <img
                    alt={jersey.name}
                    className="h-[84%] w-auto object-contain transition duration-500 group-hover:scale-105"
                    loading="lazy"
                    src={jersey.image}
                  />
                </div>
                <div className="p-3 sm:p-5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div>
                      <p className="mb-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#304DFE]">
                        {jersey.kit}
                      </p>
                      <h2 className="text-[15px] font-black leading-tight text-[#021126] sm:mt-2 sm:text-[21px]">
                        {jersey.name}
                      </h2>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-[11px] font-black uppercase tracking-[0.12em] text-[#304DFE]">
                        {worldwide.t("sale")}
                      </p>
                      <p className="mt-1 font-title text-[28px] leading-none text-[#021126] sm:text-[34px]">
                        {worldwide.productPrice(jersey.slug, jersey.price)}
                      </p>
                      <p className="text-[12px] font-black text-[#8993a3] line-through">
                        {worldwide.productOldPrice(jersey.slug, jersey.originalPrice)}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 line-clamp-3 min-h-[54px] text-[12px] font-semibold leading-relaxed text-[#5c687b] sm:mt-3 sm:min-h-[48px] sm:text-[14px]">
                    {jersey.description}
                  </p>
                  <div className="mt-4 flex flex-col gap-2 border-t border-[#e7edf6] pt-3 sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:pt-4">
                    <span className="text-[10px] font-black uppercase tracking-[0.16em] text-[#7c8798] sm:text-[11px] sm:tracking-[0.2em]">
                      XS - 3XL
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-[0.12em] text-[#304DFE] sm:text-[12px] sm:tracking-[0.16em]">
                      {worldwide.t("view")}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {!filteredJerseys.length ? (
            <div className="rounded-[8px] border border-[#dfe7f3] bg-white p-8 text-center">
              <p className="text-lg font-black text-[#021126]">{worldwide.t("noResultsTitle")}</p>
              <p className="mt-2 text-sm font-semibold text-[#647086]">
                {worldwide.t("noResultsBody")}
              </p>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
