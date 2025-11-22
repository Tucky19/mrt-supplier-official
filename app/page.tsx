// app/page.tsx
import Image from "next/image";
import QuoteForm from "./components/QuoteForm";

export default function HomePage() {
  return (
    <main className="page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">MRT Supplier Co., Ltd.</p>
          <h1 className="hero__title">Industrial Parts, Done Right</h1>
          <p className="hero__subtitle">
            อะไหล่อุตสาหกรรม · ไส้กรอง · ตลับลูกปืน · ซีล · ชิ้นส่วนเครื่องจักร
            สำหรับโรงงานอุตสาหกรรม แผนกจัดซื้อ วิศวกร และทีมซ่อมบำรุง
            สินค้าของแท้จากแบรนด์ชั้นนำ พร้อมส่งภายใน 24–48 ชม.
            ช่วยลด Downtime ให้โรงงานของคุณ
          </p>

          <div className="hero__actions">
            <a href="#quote" className="btn btn--primary">
              ขอใบเสนอราคา (ภายใน 10 นาที)
            </a>
            <a href="/catalog" className="btn btn--outline">
              ค้นหาสินค้าในแคตตาล็อก
            </a>
          </div>

          <p className="hero__trust">
            รองรับลูกค้าโรงงานมากกว่า <strong>300+ แห่งทั่วประเทศ</strong>
          </p>
        </div>

        <div className="hero__image">
          <div className="hero__image-frame">
            <Image
              src="/images/hero-industrial-parts.jpg"
              alt="Industrial bearings and filters"
              fill
              className="hero__image-img"
              priority
            />
          </div>
          <div className="hero__badge">
            <span>ของแท้ 100%</span>
            <span>NTN • Donaldson • MANN-FILTER</span>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="section section--light stats">
        <div className="section__inner stats__grid">
          <div className="stats__item">
            <p className="stats__number">10+ ปี</p>
            <p className="stats__label">ประสบการณ์ด้านอะไหล่อุตสาหกรรม</p>
          </div>
          <div className="stats__item">
            <p className="stats__number">1,000+ รายการ</p>
            <p className="stats__label">สินค้าในสต็อก</p>
          </div>
          <div className="stats__item">
            <p className="stats__number">24–48 ชม.</p>
            <p className="stats__label">จัดส่งทั่วประเทศ</p>
          </div>
          <div className="stats__item">
            <p className="stats__number">350+ โรงงาน</p>
            <p className="stats__label">ที่ไว้วางใจเรา</p>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section id="catalog" className="section">
        <div className="section__inner">
          <header className="section__header">
            <h2 className="section__title">หมวดสินค้า</h2>
            <p className="section__subtitle">
              แบ่งตามประเภทสินค้าเพื่อให้จัดซื้อและวิศวกรค้นหาอะไหล่ได้ง่ายและตรงสเปก
            </p>
          </header>

          <div className="grid grid--3">
            <article className="card">
              <h3 className="card__title">ตลับลูกปืน (Bearings)</h3>
              <p className="card__meta">NTN • KOYO • IKO</p>
              <p className="card__text">
                ตลับลูกปืนสำหรับมอเตอร์, Conveyor, Blower และเครื่องจักรโรงงานงานหนัก
                เน้นงานรอบสูง อายุการใช้งานยาวนาน สำหรับโรงงานที่ต้องการลด Downtime
              </p>
              <a href="/catalog" className="card__link">
                ดูแคตตาล็อกตลับลูกปืน →
              </a>
            </article>

            <article className="card">
              <h3 className="card__title">ไส้กรองอุตสาหกรรม (Industrial Filters)</h3>
              <p className="card__meta">Donaldson • MANN-FILTER • Fleetguard</p>
              <p className="card__text">
                ไส้กรองอากาศ น้ำมัน และไฮดรอลิกสำหรับเครื่องจักร, Air Compressor,
                รถแทรคเตอร์ และรถงานหนัก สินค้าของแท้ตรงสเปกเดิม
              </p>
              <a href="/catalog" className="card__link">
                ดูแคตตาล็อกไส้กรอง →
              </a>
            </article>

            <article className="card">
              <h3 className="card__title">ซีล / โอริง / ซีลน้ำมัน</h3>
              <p className="card__meta">ซีลเพลา • ซีลปั๊ม • ซีลกระบอกไฮดรอลิก</p>
              <p className="card__text">
                ซีลสำหรับงานหมุนและงานกระบอกไฮดรอลิกในโรงงาน
                ช่วยป้องกันการรั่วซึมและยืดอายุการใช้งานของอุปกรณ์
              </p>
              <a href="/catalog" className="card__link">
                ดูซีลทั้งหมด →
              </a>
            </article>

            <article className="card">
              <h3 className="card__title">อะไหล่รถแทรคเตอร์ / รถงานหนัก</h3>
              <p className="card__meta">เครื่องจักรกลการเกษตร • รถขุด • รถบรรทุก</p>
              <p className="card__text">
                ไส้กรองเครื่องยนต์ ไส้กรองไฮดรอลิก และตลับลูกปืนสำหรับรถแทรคเตอร์,
                รถขุด, รถบรรทุก และรถเทรลเลอร์
              </p>
              <a href="/catalog" className="card__link">
                ดูอะไหล่รถแทรคเตอร์ →
              </a>
            </article>

            <article className="card">
              <h3 className="card__title">Hydraulic &amp; Pneumatic Parts</h3>
              <p className="card__meta">กระบอกไฮดรอลิก • วาล์ว • ฟิตติ้ง</p>
              <p className="card__text">
                อุปกรณ์ระบบไฮดรอลิกและนิวเมติกสำหรับสายการผลิตและงานซ่อมบำรุง
                เน้นคุณภาพและความทนทาน
              </p>
              <a href="/catalog" className="card__link">
                ดูอุปกรณ์ไฮดรอลิก &amp; นิวเมติก →
              </a>
            </article>

            <article className="card">
              <h3 className="card__title">อะไหล่โรงงานอื่น ๆ</h3>
              <p className="card__meta">ตามรายการที่ต้องการ</p>
              <p className="card__text">
                หากมีรายการอะไหล่เฉพาะ สามารถส่งรายการให้เราเทียบรุ่นและเสนอราคา
                ครบจบในครั้งเดียว
              </p>
              <a href="#quote" className="card__link">
                ส่งรายการอะไหล่เพื่อขอใบเสนอราคา →
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section id="industries" className="section section--light">
        <div className="section__inner">
          <header className="section__header">
            <h2 className="section__title">อุตสาหกรรมที่เราให้บริการ</h2>
            <p className="section__subtitle">
              รองรับทั้งโรงงานผลิต ระบบสาธารณูปโภค และกลุ่มรถงานหนัก
              เพื่อให้การจัดซื้ออะไหล่ทำได้ง่ายและรวดเร็ว
            </p>
          </header>

          <div className="grid grid--3">
            <article className="pill">
              <h3 className="pill__title">โรงงานอาหารและเครื่องดื่ม</h3>
              <p className="pill__text">
                อะไหล่สำหรับสายการผลิตที่ต้องการความต่อเนื่องและมาตรฐานสูง
              </p>
              <a href="#" className="pill__link">
                ดูอะไหล่สำหรับโรงงานอาหาร →
              </a>
            </article>

            <article className="pill">
              <h3 className="pill__title">ปิโตรเคมี / เคมีภัณฑ์</h3>
              <p className="pill__text">
                ตลับลูกปืนและไส้กรองสำหรับปั๊ม, Blower และระบบท่อในหน้างานเคมี
              </p>
              <a href="#" className="pill__link">
                ดูอะไหล่สำหรับปิโตรเคมี →
              </a>
            </article>

            <article className="pill">
              <h3 className="pill__title">เหมือง / โรงโม่หิน</h3>
              <p className="pill__text">
                อะไหล่สำหรับงานหนักที่ต้องการความทนทานเป็นพิเศษ
              </p>
              <a href="#" className="pill__link">
                ดูอะไหล่สำหรับเหมือง →
              </a>
            </article>

            <article className="pill">
              <h3 className="pill__title">โรงสี / การเกษตร</h3>
              <p className="pill__text">
                ตลับลูกปืน, ซีล และไส้กรองสำหรับเครื่องจักรงานเกษตรและโรงสี
              </p>
              <a href="#" className="pill__link">
                ดูอะไหล่สำหรับงานเกษตร →
              </a>
            </article>

            <article className="pill">
              <h3 className="pill__title">Logistics &amp; Fleet</h3>
              <p className="pill__text">
                ไส้กรองและอะไหล่สำหรับรถบรรทุกและรถเทรลเลอร์
                ที่ต้องการความพร้อมใช้งานสูง
              </p>
              <a href="#" className="pill__link">
                ดูอะไหล่สำหรับ Fleet →
              </a>
            </article>

            <article className="pill">
              <h3 className="pill__title">โรงงานทั่วไป</h3>
              <p className="pill__text">
                รองรับงานซ่อมบำรุงและจัดซื้ออะไหล่สำหรับโรงงานอุตสาหกรรมทั่วไป
              </p>
              <a href="#quote" className="pill__link">
                ส่งรายการอะไหล่ให้เราช่วยจัดการ →
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Tools for Purchasing & Engineers */}
      <section className="section">
        <div className="section__inner">
          <header className="section__header">
            <h2 className="section__title">เครื่องมือสำหรับจัดซื้อและวิศวกร</h2>
            <p className="section__subtitle">
              ออกแบบมาเพื่อให้การค้นหาและจัดซื้ออะไหล่ทำได้ง่ายเหมือนใช้เครื่องมือ
              ไม่ใช่แค่ดูโบรชัวร์
            </p>
          </header>

          <div className="grid grid--3">
            <article className="tool">
              <h3 className="tool__title">ค้นหาตามรหัสรุ่น</h3>
              <p className="tool__text">
                พิมพ์รหัสบนลูกปืนหรือไส้กรอง แล้วค้นหาอะไหล่ที่ตรงรุ่นได้ทันที
                เหมาะสำหรับวิศวกรและช่างที่รู้ Part Number อยู่แล้ว
              </p>
              <a href="/catalog" className="tool__link">
                เริ่มค้นหาสินค้า →
              </a>
            </article>

            <article className="tool">
              <h3 className="tool__title">อัปโหลดรูปอะไหล่</h3>
              <p className="tool__text">
                ถ่ายรูปป้ายชื่อรุ่นหรือสติ๊กเกอร์บนอะไหล่
                แล้วส่งให้เราช่วยหาอะไหล่แท้หรือรุ่นทดแทน
              </p>
              <a href="#quote" className="tool__link">
                แนบรูปอะไหล่ในฟอร์มขอราคา →
              </a>
            </article>

            <article className="tool">
              <h3 className="tool__title">แนบไฟล์ Excel รายการอะไหล่</h3>
              <p className="tool__text">
                สำหรับแผนกจัดซื้อที่มีรายการหลายตัว
                สามารถส่งไฟล์สรุปให้เราช่วยจัดทำใบเสนอราคาครบชุดในครั้งเดียว
              </p>
              <a href="#quote" className="tool__link">
                ส่งไฟล์รายการอะไหล่ →
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Brand Carousel */}
      <section id="brands" className="section section--dark brands">
        <div className="section__inner">
          <header className="section__header section__header--center">
            <h2 className="section__title section__title--light">
              แบรนด์ที่เราให้บริการ
            </h2>
            <p className="section__subtitle section__subtitle--light">
              สินค้าของแท้จากผู้ผลิตชั้นนำด้านตลับลูกปืนและไส้กรองอุตสาหกรรม
            </p>
          </header>

          <div className="brands__row">
            <span className="brands__item">NTN</span>
            <span className="brands__item">KOYO</span>
            <span className="brands__item">IKO</span>
            <span className="brands__item">Donaldson</span>
            <span className="brands__item">MANN-FILTER</span>
            <span className="brands__item">Fleetguard</span>
            <span className="brands__item">Baldwin</span>
          </div>
        </div>
      </section>

      {/* Quote Request Form */}
      <section id="quote" className="section section--light">
        <div className="section__inner">
          <header className="section__header section__header--center">
            <h2 className="section__title">ส่งรายการอะไหล่มาให้เราช่วยจัดการ</h2>
            <p className="section__subtitle">
              แนบรายการอะไหล่ รูปภาพ หรือไฟล์ Excel เพื่อให้เราช่วยเทียบรุ่น
              ตรวจสอบสต็อก และออกใบเสนอราคาให้ภายใน 10 นาที (ในเวลาทำการ)
            </p>
          </header>

          <QuoteForm />
        </div>
      </section>
    </main>
  );
}
