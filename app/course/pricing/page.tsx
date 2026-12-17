import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/course/legal-page";
import { BUSINESS, COURSE_NAME, COURSE_NAME_EN, OFFER, sar, stack } from "@/lib/course";

export const metadata: Metadata = {
  title: `الخدمات والأسعار | ${COURSE_NAME}`,
};

export default function PricingPage() {
  return (
    <LegalPage title="الخدمات والأسعار" updated={BUSINESS.policyUpdated}>
      <section>
        <h2>وصف الخدمة</h2>
        <p>
          <strong>{COURSE_NAME}</strong> برنامج تعليمي إلكتروني باللغة العربية، موجّه إلى طلاب البرمجة والتخصصات التقنية.
          يهدف البرنامج إلى تعليم المشترك كيفية تعلّم البرمجة وفق منهجية قائمة على أبحاث علم الأعصاب في التعلّم. تبلغ مدة
          البرنامج ستين يومًا، بمعدل ثلاثين دقيقة يوميًا.
        </p>
      </section>

      <section>
        <h2>الباقة والسعر</h2>
        <div className="my-6 rounded-2xl border border-line p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div className="text-lg font-semibold">باقة واحدة: {COURSE_NAME}</div>
            <div className="text-3xl font-bold">
              {sar(OFFER.price)} <span className="text-lg font-medium">ريال سعودي</span>
            </div>
          </div>
          <ul className="mt-3 text-sm text-muted">
            <li>يُدفع المبلغ مرة واحدة، دون اشتراك دوري أو رسوم إضافية.</li>
            <li>{BUSINESS.vatAr}</li>
          </ul>
        </div>
        <p>تتضمن الباقة ما يلي:</p>
        <ul>
          {stack.map((s) => (
            <li key={s.name}>
              <strong>{s.formalName}</strong>: {s.formal}.
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>آلية تقديم الخدمة</h2>
        <ul>
          <li>الخدمة رقمية بالكامل، ولا يترتب عليها شحن أي منتج مادي.</li>
          <li>تُرسل بيانات الوصول إلى البرنامج إلى البريد الإلكتروني للمشترك بعد إتمام عملية الدفع.</li>
          <li>مدة الوصول: {BUSINESS.accessAr}</li>
          <li>عدد المقاعد محدود بـ{sar(OFFER.seats)} مشتركًا.</li>
        </ul>
      </section>

      <section>
        <h2>الضمان والاسترداد</h2>
        <p>
          نضمن تحسّن المشترك في البرمجة خلال {sar(OFFER.guaranteeDays)} يومًا من تاريخ الشراء، وإلا يحق له استرداد المبلغ
          المدفوع كاملًا. للاطلاع على التفاصيل، يُرجى مراجعة <Link href="/course/refund-policy">سياسة الاسترداد</Link>.
        </p>
      </section>

      <section>
        <h2>معلومات التواصل</h2>
        <p>
          {BUSINESS.name} · {BUSINESS.registration}
          <br />
          البريد الإلكتروني: <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
        </p>
      </section>

      {/* English version for payment-provider review */}
      <section dir="ltr" lang="en" className="mt-16 border-t border-line pt-12 text-left">
        <h2>Services &amp; Pricing (English)</h2>
        <p>
          <strong>{COURSE_NAME_EN}</strong> ({COURSE_NAME}) is an online, Arabic-language educational program that teaches
          programming students how to learn programming using research-based learning methods. The program runs for 60 days
          at about 30 minutes per day.
        </p>
        <h3>Package &amp; price</h3>
        <ul>
          <li>
            One package only: <strong>{OFFER.price} SAR</strong>, one-time payment. No subscription, no hidden fees.
          </li>
          <li>{BUSINESS.vatEn}</li>
        </ul>
        <p>Included:</p>
        <ul>
          {stack.map((s) => (
            <li key={s.nameEn}>{s.nameEn}</li>
          ))}
        </ul>
        <h3>Delivery</h3>
        <ul>
          <li>Fully digital service. Nothing is shipped.</li>
          <li>Access details are sent by email after payment is completed.</li>
          <li>Access period: {BUSINESS.accessEn}</li>
          <li>Limited to {OFFER.seats} participants.</li>
        </ul>
        <h3>Refunds</h3>
        <p>
          Full refund within {OFFER.guaranteeDays} days of purchase. See our <Link href="/course/refund-policy">Refund Policy</Link>.
        </p>
        <h3>Contact</h3>
        <p>
          {BUSINESS.nameEn} · {BUSINESS.registration}
          <br />
          Email: <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
        </p>
      </section>
    </LegalPage>
  );
}
