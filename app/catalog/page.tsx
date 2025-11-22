// app/catalog/page.tsx
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { getAllProducts, type Product, type ProductCategory } from "../data/products";

const CATEGORY_LABELS: Record<ProductCategory, string> = {
  bearing: "ตลับลูกปืน",
  filter: "ไส้กรอง",
  seal: "ซีล / โอริง",
  tractor: "อะไหล่รถแทรคเตอร์ / รถงานหนัก",
  hydraulic: "อุปกรณ์ไฮดรอลิก / นิวเมติก",
  other: "อะไหล่โรงงานอื่น ๆ",
};

export default function CatalogPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProductCategory | "all">("all");
  const [brand, setBrand] = useState<string>("all");

  const products = useMemo(() => getAllProducts(), []);

  const brands = useMemo(
    () => Array.from(new Set(products.map((p) => p.brand))).sort(),
    [products],
  );

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCategory = category === "all" || p.category === category;
      const matchBrand = brand === "all" || p.brand === brand;

      const q = query.trim().toLowerCase();
      const matchQuery =
        q === "" ||
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q));

      return matchCategory && matchBrand && matchQuery;
    });
  }, [products, query, category, brand]);

  return (
    <main className="page">
      <section className="section section--light">
        <div className="section__inner">
          <header className="section__header">
            <h1 className="section__title">Catalog อะไหล่อุตสาหกรรม</h1>
            <p className="section__subtitle">
              ค้นหาอะไหล่จากชื่อรุ่น, รหัสสินค้า, ยี่ห้อ หรือเลือกจากหมวดหมู่ด้านล่าง
              ผลลัพธ์นี้เป็นตัวอย่างเบื้องต้นและสามารถขยายรายการสินค้าได้ในอนาคต
            </p>
          </header>

          {/* Filters */}
          <div className="catalog-filters">
            <input
              type="text"
              placeholder="ค้นหาจากชื่อสินค้า / รหัสรุ่น / ยี่ห้อ..."
              className="form__input catalog-filters__search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            <div className="catalog-filters__row">
              <select
                className="form__input catalog-filters__select"
                value={category}
                onChange={(e) =>
                  setCategory((e.target.value as ProductCategory | "all") || "all")
                }
              >
                <option value="all">ทุกหมวดสินค้า</option>
                <option value="bearing">ตลับลูกปืน</option>
                <option value="filter">ไส้กรอง</option>
                <option value="seal">ซีล / โอริง</option>
                <option value="tractor">อะไหล่รถแทรคเตอร์ / รถงานหนัก</option>
                <option value="hydraulic">อุปกรณ์ไฮดรอลิก / นิวเมติก</option>
                <option value="other">อะไหล่โรงงานอื่น ๆ</option>
              </select>

              <select
                className="form__input catalog-filters__select"
                value={brand}
                onChange={(e) => setBrand(e.target.value || "all")}
              >
                <option value="all">ทุกยี่ห้อ</option>
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results */}
          <div className="grid grid--3">
            {filtered.map((product) => (
              <article key={product.slug} className="catalog-card">
                <div className="catalog-card__badge">
                  {CATEGORY_LABELS[product.category]}
                </div>
                <h2 className="catalog-card__title">{product.name}</h2>
                <p className="catalog-card__meta">
                  {product.brand} · {product.code}
                </p>
                <p className="catalog-card__text">{product.summary}</p>

                <div className="catalog-card__actions">
                  <Link
                    href={`/catalog/${product.slug}`}
                    className="btn btn--ghost btn--sm"
                  >
                    ดูรายละเอียดสินค้า
                  </Link>
                  <a href="/#quote" className="catalog-card__link">
                    ขอราคา / เช็คสต็อก →
                  </a>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="catalog-empty">
              ไม่พบสินค้าที่ตรงกับเงื่อนไขการค้นหา
              ลองเปลี่ยนคำค้นหรือส่งรายการอะไหล่ให้เราช่วยตรวจสอบที่ฟอร์มด้านล่างหน้า
              Home
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
