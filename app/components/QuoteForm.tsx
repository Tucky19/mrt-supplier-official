// app/components/QuoteForm.tsx
"use client";

import { FormEvent, useState } from "react";

interface QuoteFormState {
  companyName: string;
  contactName: string;
  contactRole: string;
  phoneOrLine: string;
  email: string;
  items: string;
}

export default function QuoteForm() {
  const [form, setForm] = useState<QuoteFormState>({
    companyName: "",
    contactName: "",
    contactRole: "",
    phoneOrLine: "",
    email: "",
    items: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Client-side validation
    if (!form.companyName.trim()) {
      setError("กรุณากรอกชื่อบริษัท / หน่วยงาน");
      return;
    }
    if (!form.contactName.trim()) {
      setError("กรุณากรอกชื่อผู้ติดต่อ");
      return;
    }
    if (!form.phoneOrLine.trim()) {
      setError("กรุณากรอกเบอร์โทรหรือ Line ID");
      return;
    }
    if (!form.items.trim()) {
      setError("กรุณากรอกรายการอะไหล่ที่ต้องการ");
      return;
    }

    try {
      setSubmitting(true);

      const res = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const json = await res.json();

      if (!res.ok || !json.ok) {
        setError(
          json?.error ||
            "ส่งข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้งหรือติดต่อผ่าน Line",
        );
        return;
      }

      // ✅ GA4 event: quote_submit
      if (typeof window !== "undefined") {
        const w = window as any;
        if (typeof w.gtag === "function") {
          w.gtag("event", "quote_submit", {
            event_category: "quote",
            event_label: form.companyName || undefined,
          });
        }
      }

      // สำเร็จ
      setSuccess(
        "ส่งคำขอใบเสนอราคาเรียบร้อยแล้ว! เราจะติดต่อกลับภายใน 10 นาที (ในเวลาทำการ)",
      );
      setForm({
        companyName: "",
        contactName: "",
        contactRole: "",
        phoneOrLine: "",
        email: "",
        items: "",
      });
    } catch (err) {
      console.error(err);
      setError("เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form__grid">
        <div className="form__field">
          <label className="form__label">ชื่อบริษัท / หน่วยงาน *</label>
          <input
            type="text"
            className="form__input"
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            placeholder="เช่น บริษัท เอ็มอาร์ที ซัพพลายเออร์ จำกัด"
          />
        </div>

        <div className="form__field">
          <label className="form__label">ชื่อผู้ติดต่อ *</label>
          <input
            type="text"
            className="form__input"
            name="contactName"
            value={form.contactName}
            onChange={handleChange}
            placeholder="ชื่อ–นามสกุล"
          />
        </div>

        <div className="form__field">
          <label className="form__label">ตำแหน่ง</label>
          <select
            className="form__input"
            name="contactRole"
            value={form.contactRole}
            onChange={handleChange}
          >
            <option value="">เลือกตำแหน่ง</option>
            <option value="purchasing">จัดซื้อ</option>
            <option value="engineer">วิศวกร</option>
            <option value="maintenance">ช่างซ่อมบำรุง</option>
            <option value="owner">เจ้าของกิจการ</option>
            <option value="other">อื่น ๆ</option>
          </select>
        </div>

        <div className="form__field">
          <label className="form__label">เบอร์โทร / Line ID *</label>
          <input
            type="text"
            className="form__input"
            name="phoneOrLine"
            value={form.phoneOrLine}
            onChange={handleChange}
            placeholder="กรอกเบอร์โทรหรือ Line ID"
          />
        </div>

        <div className="form__field">
          <label className="form__label">อีเมล</label>
          <input
            type="email"
            className="form__input"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="สำหรับส่งใบเสนอราคา (ถ้ามี)"
          />
        </div>

        <div className="form__field form__field--full">
          <label className="form__label">
            รายการอะไหล่ที่ต้องการ (ระบุชื่อสินค้า/รหัสรุ่น/จำนวน) *
          </label>
          <textarea
            className="form__textarea"
            rows={5}
            name="items"
            value={form.items}
            onChange={handleChange}
            placeholder={`เช่น
1) ตลับลูกปืน NTN 6205ZZ จำนวน 10 ตัว
2) ไส้กรอง Donaldson P550388 จำนวน 4 ชิ้น`}
          />
        </div>

        <div className="form__field form__field--full">
          <label className="form__label">
            แนบไฟล์ (รูปอะไหล่ / ใบรายการ / Excel)
          </label>
          <input type="file" className="form__input" disabled />
          <p className="form__hint">
            ฟีเจอร์แนบไฟล์สามารถเปิดใช้งานในขั้นถัดไป (ตอนนี้กรุณาแนบผ่าน Line
            แทน)
          </p>
        </div>
      </div>

      {error && <p className="form__status form__status--error">{error}</p>}
      {success && (
        <p className="form__status form__status--success">{success}</p>
      )}

      <div className="form__actions">
        <button
          type="submit"
          className="btn btn--primary"
          disabled={submitting}
        >
          {submitting ? "กำลังส่งข้อมูล..." : "ส่งใบขอเสนอราคา"}
        </button>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() =>
            window.open("https://line.me/ti/p/your-line-id-here", "_blank")
          }
        >
          แอดไลน์เพื่อส่งรายการผ่าน Line
        </button>
      </div>

      <p className="form__note">
        เราจะติดต่อกลับพร้อมใบเสนอราคาภายใน{" "}
        <strong>10 นาที (ในเวลาทำการ)</strong>
      </p>
    </form>
  );
}
