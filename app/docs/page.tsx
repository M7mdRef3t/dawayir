import Link from "next/link";

export const metadata = {
  title: "التوثيق | دواير — SDK & API لذكاء العلاقات",
  description:
    "توثيق حزمة @alrehla/dawayir وواجهات برمجة التطبيقات REST لتحليل دوائر العلاقات والوقاية من الاحتراق الوظيفي.",
};

export default function DocsPage() {
  return (
    <>
      <div className="ambient" />

      <nav className="nav">
        <div className="container nav__inner">
          <Link href="/" className="nav__logo">
            <div className="nav__logo-rings">
              <span />
              <span />
              <span />
            </div>
            <span>دواير</span>
          </Link>
          <div className="nav__links">
            <Link href="/#playground">ساحة التجربة</Link>
            <Link href="/#features">المميزات</Link>
            <Link href="/#quickstart">البداية السريعة</Link>
            <Link href="/docs" style={{ color: "var(--dw-text)", fontWeight: 700 }}>
              التوثيق
            </Link>
          </div>
        </div>
      </nav>

      <main className="section" style={{ paddingTop: 120 }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="hero__badge" style={{ marginBottom: 16 }}>
            📘 توثيق @alrehla/dawayir · v2.0
          </div>
          <h1 style={{ fontSize: 38, fontWeight: 800, marginBottom: 12 }}>
            توثيق SDK وواجهة API لمنصة دواير
          </h1>
          <p style={{ color: "var(--dw-text-secondary)", fontSize: 16, marginBottom: 40, lineHeight: 1.8 }}>
            ادمج محرك ذكاء العلاقات من <strong>الرحلة (Alrehla)</strong> داخل تطبيقاتك التدريبية،
            منصات الصحة النفسية، أو أنظمة الموارد البشرية والفرق عن بُعد (مثل <strong>رواق</strong>).
          </p>

          {/* 1. Core SDK */}
          <section
            style={{
              background: "var(--dw-bg-card)",
              border: "1px solid var(--dw-border)",
              borderRadius: "var(--dw-radius)",
              padding: 28,
              marginBottom: 24,
            }}
          >
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 10 }}>
              1. تثبيت واستخدام الـ SDK
            </h2>
            <p style={{ color: "var(--dw-text-secondary)", fontSize: 14, marginBottom: 16 }}>
              الحزمة تعمل محلياً 100% (Local-First) بدون تسريب أسماء العلاقات، وتوفر تصنيفاً تلقائياً
              للدوائر الثلاث وحساب الإحصائيات والأنماط المخفية.
            </p>
            <div className="code-block" style={{ margin: 0 }}>
              <pre>
                <code>{`npm install @alrehla/dawayir

import {
  createNode,
  createEdge,
  createGraph,
  analyzeGraph,
  getRingStats,
} from "@alrehla/dawayir";

const nodes = [
  createNode("أمي", "green", 92),
  createNode("مدير الفريق", "yellow", 54),
  createNode("عميل متوتر", "red", 20),
];

const graph = createGraph(nodes, [
  createEdge(nodes[0].id, nodes[1].id, "stable", 0.6),
]);

const stats = getRingStats(graph);
const insights = analyzeGraph(graph);
console.log(stats, insights.hiddenPatterns);`}</code>
              </pre>
            </div>
          </section>

          {/* 2. REST API */}
          <section
            style={{
              background: "var(--dw-bg-card)",
              border: "1px solid var(--dw-border)",
              borderRadius: "var(--dw-radius)",
              padding: 28,
              marginBottom: 24,
            }}
          >
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 12 }}>
              2. واجهات برمجة التطبيقات (REST API)
            </h2>

            <div style={{ marginBottom: 20 }}>
              <div style={{ fontWeight: 700, color: "var(--dw-green)", marginBottom: 6 }}>
                POST /api/v1/analyze
              </div>
              <p style={{ color: "var(--dw-text-secondary)", fontSize: 14, marginBottom: 10 }}>
                يستقبل مصفوفة العقد (<code>nodes</code>) والروابط (<code>edges</code>) وحالة المستخدم
                اختيارياً (<code>userState</code>) ويعيد إحداثيات الرسم البياني وتحليل محرك السيادة
                (<code>Sovereign Engine</code>).
              </p>
              <div className="code-block" style={{ margin: 0 }}>
                <pre>
                  <code>{`curl -X POST https://dawayir.alrehla.app/api/v1/analyze \\
  -H "Content-Type: application/json" \\
  -d '{
    "sessionId": "demo-team-01",
    "nodes": [
      { "id": "n1", "label": "عضو 1", "ring": "green", "score": 88 },
      { "id": "n2", "label": "عضو 2", "ring": "red", "score": 22 }
    ],
    "edges": []
  }'`}</code>
                </pre>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 700, color: "var(--dw-yellow)", marginBottom: 6 }}>
                GET &amp; POST /api/v1/sync
              </div>
              <p style={{ color: "var(--dw-text-secondary)", fontSize: 14 }}>
                مزامنة خريطة الجلسة مع حفظ تلقائي محلي (Local-First) كنسخة احتياطية فورية في حال عدم
                توفر الاتصال السحابي.
              </p>
            </div>
          </section>

          {/* 3. Ecosystem & RAWAQ B2B */}
          <section
            style={{
              background: "var(--dw-bg-card)",
              border: "1px solid var(--dw-border)",
              borderRadius: "var(--dw-radius)",
              padding: 28,
              marginBottom: 32,
            }}
          >
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 10 }}>
              3. التكامل مع منظومة الرحلة + رواق (HR &amp; Remote Ops)
            </h2>
            <p style={{ color: "var(--dw-text-secondary)", fontSize: 14, lineHeight: 1.8, marginBottom: 18 }}>
              يعمل محرك دواير بتكامل مباشر مع أدوات منظومة الرحلة للأفراد والشركات:
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <a
                href="https://rawaq.alrehla.app/remote-ops"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
                style={{ padding: "10px 18px", fontSize: 13 }}
              >
                رواق للشركات والـ HR ↗
              </a>
              <a
                href="https://taqa.alrehla.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
                style={{ padding: "10px 18px", fontSize: 13 }}
              >
                خريطة طاقتك (اختبار ١٠ دقايق) ↗
              </a>
              <a
                href="https://payhip.com/b/J2lkA"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
                style={{ padding: "10px 18px", fontSize: 13 }}
              >
                بروتوكول إغلاق اليوم ($17) ↗
              </a>
              <a
                href="https://alrehla.app/#hub"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
                style={{ padding: "10px 18px", fontSize: 13 }}
              >
                الدار — Alrehla Hub ↗
              </a>
            </div>
          </section>

          <Link href="/" className="btn btn--ghost">
            ← العودة إلى ساحة التجربة
          </Link>
        </div>
      </main>
    </>
  );
}
