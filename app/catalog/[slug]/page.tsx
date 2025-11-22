// app/catalog/[slug]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllProducts,
  getProductBySlug,
  type Product,
} from "../../data/products";

type PageProps = {
  params: { slug: string };
};

// สร้าง static path สำหรับแต่ละ product
export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

// สร้าง metadata ตามสินค้าแต่ละตัว
export function generateMetadata({ params }: PageProps): Metadata {
  const product = getProductBySlug(params.slug);

  if (!product) {
    return {
      title: "สินค้าไม่พบ | MRT Supplier",
    };
  }

  const title = `${product.name} | ${product.brand} | MRT Supplier`;
  const description =
    product.summary ||
    `อะไหล่อุตสาหกรรม ${product.name} (${product.code}) จากแบรนด์ ${product.brand}`;

  return {
    title,
    description,
  };
}

export default function ProductDetailPage({ params }: PageProps) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const specs = product!.specs || [];

  return (
    <main className="page">
      <section className="section section--light">
        <div className="section__inner product">
          <nav className="product__breadcrumbs">
            <Link href="/catalog">Catalog</Link>
            <span>/</span>
            <span>{product!.brand}</span>
            <span>/</span>
            <span>{product!.code}</span>
          </nav>

          <header className="product__header">
            <div>
              <p className="product__brand">{product!.brand}</p>
              <h1 className="product__title">{product!.name}</h1>
              <p className="product__code">รหัสรุ่น: {product!.code}</p>
            </div>

            <div className="product__cta">
              <a href="/#quote" className="btn btn--primary">
                ขอใบเสนอราคาสินค้ารุ่นนี้
              </a>
              <a href="/#quote" className="btn btn--ghost">
                ส่งรูปป้ายรุ่น / รายการอะไหล่ให้เราช่วยเทียบ
              </a>
            </div>
          </header>

          <div className="product__layout">
            <div className="product__main">
              <h2 className="product__section-title">รายละเอียดสินค้า</h2>
              <p className="product__description">{product!.description}</p>

              {product!.tags && product!.tags.length > 0 && (
                <div className="product__tags">
                  {product!.tags.map((tag) => (
                    <span key={tag} className="product__tag">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <aside className="product__sidebar">
              <div className="product__spec-card">
                <h3 className="product__spec-title">ข้อมูลสเปกหลัก</h3>
                <dl className="product__spec-list">
                  <div className="product__spec-row">
                    <dt>ยี่ห้อ</dt>
                    <dd>{product!.brand}</dd>
                  </div>
                  <div className="product__spec-row">
                    <dt>รหัสรุ่น</dt>
                    <dd>{product!.code}</dd>
                  </div>
                  {specs.map((spec) => (
                    <div key={spec.label} className="product__spec-row">
                      <dt>{spec.label}</dt>
                      <dd>{spec.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="product__spec-note">
                  * ข้อมูลสเปกสามารถอัปเดตแก้ไขให้ตรงกับสินค้าจริงของ MRT Supplier
                  ในภายหลังได้
                </p>
              </div>

              <div className="product__helper-card">
                <h3 className="product__spec-title">ให้เราช่วยจัดการแทน</h3>
                <p>
                  ถ้าไม่แน่ใจว่าสเปกนี้ตรงกับของเดิม
                  สามารถถ่ายรูปป้ายชื่อรุ่นหรือสติ๊กเกอร์บนอะไหล่
                  แล้วส่งมาที่ฟอร์มขอใบเสนอราคา หรือทาง Line ได้เลย
                </p>
                <a href="/#quote" className="product__helper-link">
                  เปิดฟอร์มขอใบเสนอราคา →
                </a>
              </div>
            </aside>
          </div>

          <footer className="product__footer">
            <Link href="/catalog" className="product__back-link">
              ← กลับไปหน้า Catalog
            </Link>
          </footer>
        </div>
      </section>
    </main>
  );
}
