// app/data/products.ts

export type ProductCategory =
  | "bearing"
  | "filter"
  | "seal"
  | "tractor"
  | "hydraulic"
  | "other";

export interface Product {
  slug: string; // ใช้ใน URL เช่น ntn-6205zz
  name: string;
  code: string;
  brand: string;
  category: ProductCategory;
  summary: string;
  description: string;
  specs?: { label: string; value: string }[];
  tags?: string[];
}

export const PRODUCTS: Product[] = [
  {
    slug: "ntn-6205zz-bearing",
    name: "ตลับลูกปืน NTN 6205ZZ",
    code: "6205ZZ",
    brand: "NTN",
    category: "bearing",
    summary: "ตลับลูกปืนเม็ดกลมร่องลึก ซีลเหล็กสองด้าน สำหรับมอเตอร์และเครื่องจักรทั่วไป",
    description:
      "ตลับลูกปืน NTN 6205ZZ เป็นตลับลูกปืนเม็ดกลมร่องลึกแบบซีลเหล็กสองด้าน เหมาะสำหรับมอเตอร์ไฟฟ้า, ปั๊ม, Blower และเครื่องจักรที่ต้องการรอบหมุนสูง เสถียร และอายุการใช้งานยาวนาน เหมาะอย่างยิ่งสำหรับโรงงานที่ต้องการลด Downtime และลดค่าใช้จ่ายด้านการซ่อมบำรุงระยะยาว.",
    specs: [
      { label: "ยี่ห้อ", value: "NTN" },
      { label: "รหัสรุ่น", value: "6205ZZ" },
      { label: "ชนิด", value: "Deep Groove Ball Bearing" },
      { label: "ซีล", value: "Metal Shield 2 ด้าน (ZZ)" },
      { label: "การใช้งานหลัก", value: "มอเตอร์, ปั๊ม, Blower, Conveyor" },
    ],
    tags: ["bearing", "ntn", "6205zz", "motor", "conveyor"],
  },
  {
    slug: "donaldson-p550388-filter",
    name: "ไส้กรองน้ำมันเครื่อง Donaldson P550388",
    code: "P550388",
    brand: "Donaldson",
    category: "filter",
    summary: "ไส้กรองน้ำมันเครื่องสำหรับเครื่องยนต์และเครื่องจักรงานหนัก มาตรฐาน Donaldson",
    description:
      "Donaldson P550388 เป็นไส้กรองน้ำมันเครื่องคุณภาพสูง สำหรับเครื่องยนต์ดีเซลและเครื่องจักรงานหนักที่ต้องการปกป้องชิ้นส่วนภายในจากสิ่งสกปรกและตะกอน มีประสิทธิภาพการกรองสูง ช่วยยืดอายุการใช้งานของน้ำมันและเครื่องยนต์ เหมาะสำหรับรถขุด, รถแทรคเตอร์ และเครื่องจักรในไซต์งานก่อสร้างหรือเหมือง.",
    specs: [
      { label: "ยี่ห้อ", value: "Donaldson" },
      { label: "รหัสรุ่น", value: "P550388" },
      { label: "ประเภท", value: "Engine Oil Filter" },
      { label: "การใช้งานหลัก", value: "รถงานหนัก, เครื่องจักรก่อสร้าง, รถแทรคเตอร์" },
    ],
    tags: ["filter", "donaldson", "p550388", "engine", "tractor"],
  },
  {
    slug: "mann-filter-c-27-125-air-filter",
    name: "ไส้กรองอากาศ MANN-FILTER C 27 125",
    code: "C 27 125",
    brand: "MANN-FILTER",
    category: "filter",
    summary: "ไส้กรองอากาศคุณภาพสูงสำหรับระบบทางเดินอากาศของเครื่องยนต์",
    description:
      "MANN-FILTER C 27 125 ออกแบบมาสำหรับป้องกันฝุ่นและสิ่งสกปรกเข้าสู่ระบบทางเดินอากาศของเครื่องยนต์ ช่วยเพิ่มประสิทธิภาพการเผาไหม้และลดการสึกหรอของเครื่องยนต์ เหมาะสำหรับรถบรรทุก, รถบัส และเครื่องจักรงานหนัก.",
    specs: [
      { label: "ยี่ห้อ", value: "MANN-FILTER" },
      { label: "รหัสรุ่น", value: "C 27 125" },
      { label: "ประเภท", value: "Air Filter" },
    ],
    tags: ["filter", "mann-filter", "air", "truck"],
  },
  {
    slug: "hydraulic-rod-seal-50x70x10",
    name: "ซีลกระบอกไฮดรอลิก 50x70x10",
    code: "RS-50-70-10",
    brand: "Generic",
    category: "hydraulic",
    summary: "ซีลเพลาสำหรับกระบอกไฮดรอลิกป้องกันการรั่วซึมของน้ำมัน",
    description:
      "ซีลกระบอกไฮดรอลิกขนาด 50x70x10 มม. สำหรับงานระบบไฮดรอลิกในโรงงานและเครื่องจักรกล ช่วยลดการรั่วซึมของน้ำมันไฮดรอลิกและรักษาแรงดันให้คงที่ เหมาะสำหรับสายการผลิตและเครื่องจักรที่เดินตลอดเวลา.",
    specs: [
      { label: "ขนาด", value: "50 x 70 x 10 mm" },
      { label: "การใช้งานหลัก", value: "กระบอกไฮดรอลิก, เครื่องจักรอุตสาหกรรม" },
    ],
    tags: ["seal", "hydraulic", "cylinder"],
  },
];

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
