"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  CheckCircle2,
  ArrowLeft,
  PhoneCall,
  Clock,
  UserCheck,
  Zap,
  X,
} from "lucide-react";

const whatsapp = "https://wa.me/972504969055";

const SHEETS_URL =
  "https://script.google.com/macros/s/AKfycbz7V3T8e8b6ixczI7qWT2OpTNUxRx96iS5VU67JlPxGAae_HSo20aecyVsLWjhfZh7FlQ/exec";

const messages = [
  { from: "client", text: "היי, ראיתי את הפרסום. אפשר פרטים?" },
  { from: "bot", text: "בטח. מה שם העסק שלך?" },
  { from: "client", text: "דניאל שירותי תיקונים" },
  { from: "bot", text: "מה הכי חשוב לך כרגע — יותר לידים או פחות פספוסים?" },
  { from: "client", text: "האמת? אני מפספס מלא שיחות" },
  { from: "bot", text: "הבנתי. אני מעביר אותך לשיחת התאמה קצרה." },
];

function isValidPhone(phone: string) {
  const clean = phone.replace(/\D/g, "");
  return /^05\d{8}$/.test(clean) || /^9725\d{8}$/.test(clean);
}

function LegalModal({
  type,
  onClose,
}: {
  type: "privacy" | "terms";
  onClose: () => void;
}) {
  const isPrivacy = type === "privacy";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
      <div className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-white/10 bg-[#11121a] p-6 text-right shadow-2xl md:p-8">
        <button
          onClick={onClose}
          className="absolute left-5 top-5 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
          aria-label="סגירה"
        >
          <X size={20} />
        </button>

        <h2 className="mb-6 text-3xl font-black">
          {isPrivacy ? "מדיניות פרטיות" : "תנאי שימוש"}
        </h2>

        {isPrivacy ? (
          <div className="space-y-5 text-sm leading-7 text-white/70">
            <p>
              מדיניות פרטיות זו מסבירה כיצד Nexora אוספת, שומרת ומשתמשת במידע
              שנמסר דרך דף הנחיתה.
            </p>

            <p>
              בעת השארת פרטים בדף, נאספים פרטים כגון שם מלא, מספר טלפון, שם
              העסק, מועד הפנייה ומקור הפנייה. מסירת המידע נעשית מרצונך.
            </p>

            <p>
              מטרת איסוף המידע היא יצירת קשר, בדיקת התאמה לשירות, מתן מידע
              ראשוני, ניהול פניות, שיפור השירות ותיעוד פנימי של לידים.
            </p>

            <p>
              המידע נשמר במערכות פנימיות כגון Google Sheets ו/או שירותים
              תפעוליים המשמשים לניהול פניות. לא נמסור את פרטיך לצדדים שלישיים
              לצורכי מכירה עצמאית, אלא אם הדבר נדרש לצורך תפעול השירות, שמירה
              על זכויותינו, דרישת דין, או בהסכמתך.
            </p>

            <p>
              השארת פרטים מהווה הסכמה לכך שניצור איתך קשר בטלפון, WhatsApp,
              SMS או דוא״ל בקשר לפנייתך. פניות שיווקיות יבוצעו בכפוף להסכמתך
              ובהתאם לדין.
            </p>

            <p>
              ניתן לבקש לעיין במידע, לתקן אותו או לבקש מחיקה, בכפוף להוראות
              הדין, באמצעות פנייה לכתובת: doublengroup8@gmail.com.
            </p>

            <p>
              אנו נוקטים אמצעים סבירים לשמירה על המידע, אך אין מערכת המאובטחת
              באופן מוחלט. שימוש בדף מהווה הסכמה למדיניות זו.
            </p>

            <p className="text-white/45">עודכן לאחרונה: אפריל 2026</p>
          </div>
        ) : (
          <div className="space-y-5 text-sm leading-7 text-white/70">
            <p>
              השימוש בדף הנחיתה של Nexora כפוף לתנאים אלה. עצם השימוש בדף או
              השארת פרטים מהווים הסכמה לתנאים.
            </p>

            <p>
              השירות המוצג בדף עוסק במערכות לניהול לידים, חזרה לפניות, סידור
              פניות ותיאום המשך טיפול עבור עסקים. אין באמור בדף התחייבות לתוצאה
              עסקית מסוימת, להכנסה, לכמות לידים או לסגירת עסקאות.
            </p>

            <p>
              התכנים בדף נועדו להצגה כללית ושיווקית בלבד. התאמת השירות לעסק
              תיבחן בשיחה או באפיון נפרד.
            </p>

            <p>
              המשתמש מתחייב למסור פרטים נכונים, מלאים ושייכים לו בלבד. אין
              להשאיר פרטים של אדם אחר ללא הרשאה.
            </p>

            <p>
              Nexora רשאית ליצור קשר עם מי שהשאיר פרטים לצורך המשך טיפול בפנייה,
              בדיקת התאמה ומתן מידע על השירות.
            </p>

            <p>
              כל זכויות היוצרים, העיצוב, הטקסטים, המותג והתוכן בדף שייכים
              ל־Nexora או למי מטעמה, ואין להעתיק, לשכפל או להשתמש בהם ללא אישור.
            </p>

            <p>
              החברה רשאית לעדכן תנאים אלה מעת לעת. המשך שימוש בדף לאחר עדכון
              התנאים מהווה הסכמה לנוסח המעודכן.
            </p>

            <p className="text-white/45">עודכן לאחרונה: אפריל 2026</p>
          </div>
        )}
      </div>
    </div>
  );
}

function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [business, setBusiness] = useState("");
  const [approved, setApproved] = useState(false);
  const [modal, setModal] = useState<"privacy" | "terms" | null>(null);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!name.trim() || !isValidPhone(phone) || !approved) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      await fetch(SHEETS_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          phone,
          business,
          source: "Nexora Landing Page",
        }),
      });

      setStatus("success");
      setName("");
      setPhone("");
      setBusiness("");
      setApproved(false);
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="rounded-[2rem] border border-white/10 bg-[#12131c]/90 p-5 shadow-2xl backdrop-blur-xl md:p-6"
      >
        <p className="mb-4 text-center text-lg font-bold text-white">
          בדיקת התאמה חינם
        </p>

        <div className="grid gap-3">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-2xl border border-white/10 bg-black/25 px-4 py-4 text-white outline-none placeholder:text-white/35 focus:border-[#7C5CFF]"
            placeholder="שם מלא"
          />

          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="rounded-2xl border border-white/10 bg-black/25 px-4 py-4 text-white outline-none placeholder:text-white/35 focus:border-[#7C5CFF]"
            placeholder="טלפון"
          />

          <input
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            className="rounded-2xl border border-white/10 bg-black/25 px-4 py-4 text-white outline-none placeholder:text-white/35 focus:border-[#7C5CFF]"
            placeholder="שם העסק"
          />

          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-white/65">
            <input
              type="checkbox"
              checked={approved}
              onChange={(e) => setApproved(e.target.checked)}
              className="mt-1"
            />
            <span>
              אני מאשר/ת יצירת קשר בקשר לפנייה שלי ומסכים/ה ל־{" "}
              <button
                type="button"
                onClick={() => setModal("privacy")}
                className="text-[#22D3EE] underline"
              >
                מדיניות הפרטיות
              </button>{" "}
              ול־{" "}
              <button
                type="button"
                onClick={() => setModal("terms")}
                className="text-[#22D3EE] underline"
              >
                תנאי השימוש
              </button>
              .
            </span>
          </label>

          <button
            type="submit"
            disabled={status === "loading"}
            className="rounded-2xl bg-gradient-to-l from-[#22D3EE] to-[#7C5CFF] px-5 py-4 font-black text-white shadow-lg shadow-[#7C5CFF]/25 transition hover:scale-[1.01] disabled:opacity-60"
          >
            {status === "loading" ? "שולח..." : "תבדקו לי התאמה"}
          </button>
        </div>

        {status === "success" && (
          <div className="mt-4 rounded-2xl border border-[#22D3EE]/30 bg-[#22D3EE]/10 p-4 text-center">
            <p className="font-bold text-[#22D3EE]">
              תודה, הפרטים התקבלו בהצלחה.
            </p>
            <p className="mt-1 text-sm text-white/65">
              נחזור אליך בקרוב ונבדוק אם זה מתאים לעסק שלך.
            </p>
          </div>
        )}

        {status === "error" && (
          <p className="mt-3 text-center text-sm font-semibold text-red-400">
            צריך למלא שם, טלפון ישראלי תקין ולאשר את תנאי השימוש והפרטיות.
          </p>
        )}

        <p className="mt-3 text-center text-sm text-white/45">
          בלי התחייבות. בלי שיחת מכירה ארוכה.
        </p>
      </form>

      <AnimatePresence>
        {modal && (
          <LegalModal type={modal} onClose={() => setModal(null)} />
        )}
      </AnimatePresence>
    </>
  );
}

function WhatsAppLive() {
  const [count, setCount] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => (prev >= messages.length ? 1 : prev + 1));
    }, 1450);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.7 }}
      className="relative rounded-[2rem] border border-white/10 bg-[#11121a] p-4 shadow-2xl"
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#7C5CFF]/25 blur-3xl" />
      <div className="absolute -left-10 bottom-10 h-32 w-32 rounded-full bg-[#22D3EE]/15 blur-3xl" />

      <div className="relative mb-4 flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <p className="font-black">ליד חדש נכנס</p>
          <p className="text-sm text-[#22D3EE]">מטופל עכשיו בזמן אמת</p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-l from-[#22D3EE] to-[#7C5CFF] text-white">
          <MessageCircle size={22} />
        </div>
      </div>

      <div className="relative min-h-[310px] space-y-3">
        <AnimatePresence>
          {messages.slice(0, count).map((m, i) => (
            <motion.div
              key={`${m.text}-${i}`}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.28 }}
              className={`max-w-[86%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-lg ${
                m.from === "bot"
                  ? "mr-auto bg-gradient-to-l from-[#22D3EE] to-[#7C5CFF] text-white"
                  : "ml-auto bg-white/10 text-white"
              }`}
            >
              {m.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Page() {
  const [showWhatsapp, setShowWhatsapp] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowWhatsapp(window.scrollY > 520);
    onScroll();

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main
      dir="rtl"
      className="min-h-screen overflow-hidden bg-[#0B0C13] text-white"
    >
      <AnimatePresence>
        {showWhatsapp && (
          <motion.a
            href={whatsapp}
            target="_blank"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-5 left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-l from-[#22D3EE] to-[#7C5CFF] text-white shadow-2xl shadow-[#7C5CFF]/30 transition hover:scale-105"
          >
            <MessageCircle />
          </motion.a>
        )}
      </AnimatePresence>

      <section className="relative px-5 pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,92,255,0.28),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.16),transparent_35%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(11,12,19,0.95))]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-5xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 inline-flex rounded-full border border-[#22D3EE]/30 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-[#22D3EE]"
            >
              אם לא ענית בזמן — הלקוח כבר בדרך למתחרה
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="text-4xl font-black leading-[1.05] tracking-[-0.05em] md:text-7xl lg:text-8xl"
            >
              אתה לא צריך עוד לידים.
              <br />
              אתה צריך להפסיק{" "}
              <span className="bg-gradient-to-l from-[#22D3EE] to-[#7C5CFF] bg-clip-text text-transparent">
                לאבד אותם.
              </span>
            </motion.h1>

            <p className="mx-auto mt-7 max-w-3xl text-xl leading-9 text-white/72 md:text-2xl">
              Nexora מכניסה לעסק שלך עובד דיגיטלי שחוזר ללקוחות, מסדר פניות,
              מתאם שיחות ועוזר להפוך התעניינות לעסקה — גם כשאתה עסוק.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#form"
                className="rounded-2xl bg-gradient-to-l from-[#22D3EE] to-[#7C5CFF] px-8 py-4 text-center font-black text-white shadow-xl shadow-[#7C5CFF]/25 transition hover:scale-[1.02]"
              >
                בדיקת התאמה חינם
              </a>

              <a
                href={whatsapp}
                target="_blank"
                className="rounded-2xl border border-white/15 bg-white/[0.04] px-8 py-4 text-center font-bold text-white transition hover:bg-white/10"
              >
                לדבר בווצאפ עכשיו
              </a>
            </div>
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-[1fr_.8fr]">
            <WhatsAppLive />
            <LeadForm />
          </div>

          <div className="mt-8 grid gap-3 text-white/72 sm:grid-cols-3">
            {[
              ["חוזר לשיחות שלא נענו", PhoneCall],
              ["מסנן לידים חמים", UserCheck],
              ["מתאם שיחה / פגישה", Clock],
            ].map(([text, Icon]: any) => (
              <div
                key={text}
                className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-4 backdrop-blur"
              >
                <Icon className="h-5 w-5 text-[#22D3EE]" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-black leading-tight md:text-5xl">
            כל ליד שלא מקבל מענה בזמן —
            <br />
            הופך לליד של מישהו אחר.
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-xl leading-9 text-white/65">
            הבעיה היא לא שאתה לא מקצועי. הבעיה היא שאתה עסוק. ובזמן שאתה עובד,
            לקוחות חדשים מחפשים תשובה עכשיו.
          </p>
        </div>
      </section>

      <section className="px-5 py-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            ["שיחה שלא נענתה", "הלקוח ניסה אותך. לא קיבל תשובה. המשיך הלאה."],
            ["הודעה שלא חזרת אליה", "הכוונה הייתה קיימת, אבל המומנטום נעלם."],
            ["ליד בלי מעקב", "בלי המשך טיפול — גם ליד טוב מתקרר מהר."],
          ].map(([title, text], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-[2rem] border border-white/10 bg-[#12131c] p-7 shadow-xl transition hover:-translate-y-1 hover:border-[#7C5CFF]/40"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-l from-[#22D3EE] to-[#7C5CFF] text-white">
                <Zap />
              </div>
              <h3 className="text-2xl font-black">{title}</h3>
              <p className="mt-4 leading-8 text-white/62">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2rem] border border-white/10 bg-[#11121a] p-6 shadow-2xl md:p-10 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-[#22D3EE]">הפתרון</p>
            <h2 className="text-3xl font-black leading-tight md:text-5xl">
              זה עובד בעסק.
              <br />
              לא “מערכת” שיושבת בצד.
            </h2>

            <p className="mt-5 text-xl leading-9 text-white/65">
              העובד הדיגיטלי נכנס בדיוק לנקודה שבה רוב הכסף נופל:
              אחרי שהלקוח פנה, לפני שהוא נסגר.
            </p>

            <div className="mt-7">
              <a
                href="#form"
                className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-l from-[#22D3EE] to-[#7C5CFF] px-7 py-4 font-black text-white transition hover:scale-[1.02]"
              >
                רוצה לבדוק התאמה <ArrowLeft />
              </a>
            </div>
          </div>

          <div className="grid gap-3">
            {[
              "לקוח פונה",
              "העובד הדיגיטלי חוזר אליו",
              "אוסף פרטים ומבין צורך",
              "מסנן רצינות",
              "מתאם המשך טיפול",
              "אתה מקבל ליד מסודר",
            ].map((x, i) => (
              <motion.div
                key={x}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 rounded-2xl bg-white/[0.045] p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-l from-[#22D3EE] to-[#7C5CFF] font-black text-white">
                  {i + 1}
                </span>
                <span className="font-bold">{x}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-10">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#7C5CFF]/30 bg-gradient-to-l from-[#22D3EE]/10 to-[#7C5CFF]/10 p-7 text-center md:p-10">
          <h2 className="text-3xl font-black md:text-5xl">
            לא בטוח כמה לידים נופלים אצלך?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-white/68">
            זה בדיוק הסימן שצריך לבדוק. ברוב העסקים הבעיה לא נראית עד שסופרים
            כמה כסף ברח בדרך.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#form"
              className="rounded-2xl bg-gradient-to-l from-[#22D3EE] to-[#7C5CFF] px-7 py-4 font-black text-white"
            >
              השאר פרטים לבדיקה
            </a>
            <a
              href={whatsapp}
              target="_blank"
              className="rounded-2xl border border-white/15 px-7 py-4 font-bold"
            >
              שלח הודעה בווצאפ
            </a>
          </div>
        </div>
      </section>

      <section id="form" className="px-5 py-20">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="mb-4 text-[#22D3EE]">בדיקת התאמה</p>
            <h2 className="text-4xl font-black leading-tight md:text-6xl">
              רוצה לעצור את בריחת הלקוחות?
            </h2>

            <p className="mt-5 text-xl leading-9 text-white/65">
              תשאיר פרטים. נבדוק איפה הלידים נופלים אצלך, ומה אפשר לבנות כדי
              להחזיר אותם למסלול.
            </p>

            <div className="mt-7 space-y-3 text-white/70">
              {[
                "נבין איפה אתה מפספס לקוחות",
                "נבדוק אם זה מתאים לעסק שלך",
                "נראה מה העובד הדיגיטלי צריך לעשות בפועל",
              ].map((x) => (
                <div key={x} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#22D3EE]" />
                  {x}
                </div>
              ))}
            </div>

            <a
              href={whatsapp}
              target="_blank"
              className="mt-7 inline-flex items-center gap-3 rounded-2xl border border-white/15 px-6 py-4 font-bold transition hover:bg-white/5"
            >
              או דבר איתי עכשיו בווצאפ <ArrowLeft />
            </a>
          </div>

          <LeadForm />
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-gradient-to-l from-[#22D3EE] to-[#7C5CFF] p-8 text-center text-white shadow-2xl shadow-[#7C5CFF]/25 md:p-12">
          <h2 className="text-3xl font-black md:text-5xl">
            כמה לקוחות כבר פספסת השבוע?
          </h2>

          <p className="mt-4 text-lg font-medium text-white/90">
            אם אתה לא יודע לענות — הגיע הזמן שהעסק שלך יתחיל לדעת.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#form"
              className="rounded-2xl bg-white px-7 py-4 font-black text-black"
            >
              השאר פרטים
            </a>
            <a
              href={whatsapp}
              target="_blank"
              className="rounded-2xl border border-white/25 px-7 py-4 font-black text-white"
            >
              שלח וואטסאפ
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-white/45">
        <button
          onClick={() => window.dispatchEvent(new CustomEvent("open-privacy"))}
          className="hidden"
        />
        <p>© 2026 Nexora. כל הזכויות שמורות.</p>
        <div className="mt-3 flex justify-center gap-4">
          <FooterLegalButton type="privacy" label="מדיניות פרטיות" />
          <FooterLegalButton type="terms" label="תנאי שימוש" />
        </div>
      </footer>
    </main>
  );
}

function FooterLegalButton({
  type,
  label,
}: {
  type: "privacy" | "terms";
  label: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="underline transition hover:text-white"
      >
        {label}
      </button>

      <AnimatePresence>
        {open && <LegalModal type={type} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}