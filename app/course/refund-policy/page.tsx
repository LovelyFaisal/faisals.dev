import type { Metadata } from "next";
import LegalPage from "@/components/course/legal-page";
import { BUSINESS, COURSE_NAME, COURSE_NAME_EN, OFFER, sar } from "@/lib/course";

export const metadata: Metadata = {
  title: `سياسة الاسترداد | ${COURSE_NAME}`,
};

export default function RefundPolicyPage() {
  const days = OFFER.guaranteeDays;
  return (
    <LegalPage title="سياسة الاسترداد" updated={BUSINESS.policyUpdated}>
      <section>
        <h2>الضمان</h2>
        <p>
          نضمن تحسّن المشترك في البرمجة خلال <strong>{sar(days)} يومًا</strong> من تاريخ الشراء، وإلا يحق له استرداد المبلغ
          المدفوع <strong>كاملًا</strong>. يكفي أن يتقدم المشترك بطلب الاسترداد، دون الحاجة إلى تقديم أي مبرر.
        </p>
      </section>

      <section>
        <h2>مدة تقديم الطلب</h2>
        <ul>
          <li>يحق للمشترك طلب استرداد المبلغ كاملًا في أي وقت خلال {sar(days)} يومًا من تاريخ الشراء.</li>
          <li>لا تُقبل طلبات الاسترداد بعد انقضاء هذه المدة.</li>
        </ul>
      </section>

      <section>
        <h2>طريقة تقديم الطلب</h2>
        <p>
          يُرسل الطلب إلى البريد الإلكتروني <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> متضمنًا ما يلي:
        </p>
        <ul>
          <li>اسم المشترك.</li>
          <li>البريد الإلكتروني المستخدم في عملية الشراء.</li>
          <li>رقم العملية أو إيصال الدفع، إن توفر.</li>
        </ul>
      </section>

      <section>
        <h2>معالجة الطلب وإعادة المبلغ</h2>
        <ul>
          <li>نؤكد استلام الطلب خلال ثلاثة أيام عمل.</li>
          <li>
            يُعاد المبلغ كاملًا (<strong>{sar(OFFER.price)} ريال</strong>) إلى وسيلة الدفع المستخدمة في عملية الشراء، خلال{" "}
            {sar(BUSINESS.refundBusinessDays)} يوم عمل من تاريخ تأكيد الطلب. وقد تختلف مدة ظهور المبلغ في الحساب بحسب
            الجهة المصرفية.
          </li>
          <li>لا تُقتطع أي رسوم إدارية من المبلغ المسترد.</li>
        </ul>
      </section>

      <section>
        <h2>ما بعد الاسترداد</h2>
        <p>يُلغى وصول المشترك إلى البرنامج ومحتواه فور إعادة المبلغ.</p>
      </section>

      <section>
        <h2>العمليات المكررة أو الخاطئة</h2>
        <p>
          في حال خصم المبلغ أكثر من مرة أو خصمه عن طريق الخطأ، يُعاد كاملًا في أي وقت، بصرف النظر عن مدة الضمان.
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
        <h2>Refund Policy (English)</h2>
        <p className="text-sm text-muted">Last updated: {BUSINESS.policyUpdatedEn}</p>
        <h3>Our guarantee</h3>
        <p>
          {COURSE_NAME_EN}: improve at programming within <strong>{days} days</strong> of purchase, or get a{" "}
          <strong>full refund</strong>. No justification or questions required.
        </p>
        <h3>Refund window</h3>
        <ul>
          <li>You may request a full refund at any time within {days} days of the purchase date.</li>
          <li>Refund requests are not accepted after the {days}-day period ends.</li>
        </ul>
        <h3>How to request a refund</h3>
        <p>
          Email <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> with your name, the email address used for the
          purchase, and the transaction number or receipt if available.
        </p>
        <h3>Refund processing</h3>
        <ul>
          <li>We confirm your request within 3 business days.</li>
          <li>
            The full amount ({OFFER.price} SAR) is returned to the original payment method within{" "}
            {BUSINESS.refundBusinessDays} business days of confirmation. Bank posting times may vary.
          </li>
          <li>No administrative fees are deducted.</li>
        </ul>
        <h3>After a refund</h3>
        <p>Access to the program and its content is removed once the refund is issued.</p>
        <h3>Duplicate or erroneous charges</h3>
        <p>Duplicate or erroneous charges are refunded in full at any time, regardless of the guarantee period.</p>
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
