// app/components/Footer.tsx
"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        {/* Brand / Intro */}
        <div className="footer__col">
          <h3 className="footer__brand">MRT Supplier Co., Ltd.</h3>
          <p className="footer__text">
            ผู้จัดจำหน่ายอะไหล่อุตสาหกรรม ตลับลูกปืน ไส้กรอง และอะไหล่รถงานหนัก
            สำหรับโรงงานอุตสาหกรรม แผนกจัดซื้อ วิศวกร และทีมซ่อมบำรุง
          </p>
          <p className="footer__text footer__text--muted">
            * ข้อมูลที่อยู่และช่องทางติดต่อสามารถอัปเดตเป็นข้อมูลจริงได้ภายหลัง
          </p>
        </div>

        {/* Contact */}
        <div className="footer__col">
          <h4 className="footer__title">ติดต่อเรา</h4>
          <p className="footer__text">โทร: 0X-XXX-XXXX</p>
          <p className="footer__text">มือถือ: 08X-XXX-XXXX</p>
          <p className="footer__text">อีเมล: sales@mrt-supplier.com</p>
          <p className="footer__text">Line ID: @mrt-supplier</p>
          <button
            type="button"
            className="btn btn--outline footer__btn"
            onClick={() =>
              window.open("https://line.me/ti/p/your-line-id-here", "_blank")
            }
          >
            แอดไลน์เพื่อสอบถาม
          </button>
        </div>

        {/* Links */}
        <div className="footer__col">
          <h4 className="footer__title">เมนูหลัก</h4>
          <div className="footer__links">
            <Link href="/" className="footer__link">
              Home
            </Link>
            <Link href="/catalog" className="footer__link">
              Catalog
            </Link>
            <a href="#brands" className="footer__link">
              Brands
            </a>
            <a href="#industries" className="footer__link">
              Industries
            </a>
            <a href="#quote" className="footer__link">
              ขอใบเสนอราคา
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <p className="footer__bottom-text">
          © {new Date().getFullYear()} MRT Supplier Co., Ltd. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
