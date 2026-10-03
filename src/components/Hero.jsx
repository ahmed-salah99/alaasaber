import { motion, useReducedMotion } from "framer-motion";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import ArrowBack from "@mui/icons-material/ArrowBack";
import SchoolOutlined from "@mui/icons-material/SchoolOutlined";

function PhysicsFormulaCard({ className, formula, label, symbol }) {
  return (
    <div className={`physics-float-item ${className}`}>
      <div className="physics-formula-card" dir="ltr">
        <span className="physics-formula-symbol" aria-hidden="true">
          {symbol}
        </span>
        <span className="physics-formula-copy">
          <strong>{formula}</strong>
          <span dir="rtl">{label}</span>
        </span>
      </div>
    </div>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <header className="hero" id="top">
      <video
        className="hero-background-video"
        src="/videos/ee.mp4"
        autoPlay={!reduceMotion}
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="hero-video-overlay" aria-hidden="true" />
      <div className="orbit o1" aria-hidden="true" />
      <div className="orbit o2" aria-hidden="true" />
      <div className="orbit o3" aria-hidden="true" />
      <div className="sun" aria-hidden="true" />
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0.01 : 0.45,
            ease: "easeOut",
            delay: 0.02,
          }}
        >
          <div className="eyebrow-row">
            <span className="eyebrow-text">
              علوم • فيزياء • الدمام، المملكة العربية السعودية
            </span>
            <span className="eyebrow-dot" aria-hidden="true" />
          </div>

          <h1 className="hero-title">
            <span>علاء صابر عبدالله أحمد</span>
            <span className="highlight">معلم فيزياء ثانوي</span>
          </h1>

          <p className="hero-summary">
            معلم فيزياء للمرحلة الثانوية، يوصل المفاهيم العلمية بوضوح ويربطها
            بالتجارب العملية.
          </p>

          <p className="lede">
            بكالوريوس علوم وتربية من جامعة الأزهر، بخبرة تدريس ممتدة بين مصر
            والمملكة العربية السعودية، ورخصة مهنية معتمدة لتدريس المرحلة
            الثانوية.
          </p>

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0.01 : 0.4,
              delay: reduceMotion ? 0 : 0.18,
            }}
          >
            <Stack
              className="hero-actions"
              direction={{ xs: "column", md: "row" }}
              spacing={2}
            >
              <Button
                component="a"
                href="#contact"
                variant="contained"
                endIcon={<SchoolOutlined />}
                sx={{
                  borderRadius: "8px",
                  minWidth: 200,
                  minHeight: 56,
                  px: 2,
                  py: 1.25,
                  fontFamily: "Cairo, sans-serif",
                  fontWeight: 700,
                  color: "#17213d",
                  backgroundColor: "#f3c868",
                  gap: 1, // تم إضافة مسافة بين النص والأيقونة
                  "& .MuiButton-endIcon": {
                    mr: 0, // لتفادي أي تضارب في اتجاهات اللغة RTL/LTR
                    ml: 0.5, // إضافة مسافة إضافية للأيقونة
                  },
                  "&:hover": {
                    backgroundColor: "#ffd982",
                    transform: "translateY(-2px)",
                  },
                  transition: "transform .2s ease, background-color .2s ease",
                }}
              >
                للتواصل معي
              </Button>
              <Button
                component="a"
                href="#timeline"
                variant="outlined"
                endIcon={<ArrowBack />}
                sx={{
                  borderRadius: "8px",
                  minWidth: 200,
                  minHeight: 56,
                  px: 2,
                  py: 1.25,
                  fontFamily: "Cairo, sans-serif",
                  fontWeight: 700,
                  color: "#fff",
                  borderColor: "rgba(255,255,255,.5)",
                  gap: 1, // تم إضافة مسافة بين النص والأيقونة
                  "& .MuiButton-endIcon": {
                    mr: 0,
                    ml: 0.5, // إضافة مسافة إضافية للأيقونة
                  },
                  "&:hover": {
                    borderColor: "#f3c868",
                    backgroundColor: "rgba(255,255,255,.08)",
                    transform: "translateY(-2px)",
                  },
                  transition:
                    "transform .2s ease, background-color .2s ease, border-color .2s ease",
                }}
              >
                استعراض الخبرات
              </Button>
            </Stack>
          </motion.div>

          <div className="hero-stats hero-stats-inline">
            <div>
              <strong>+7</strong>
              <span>شهادات ودورات تخصصية</span>
            </div>
            <div>
              <strong>5+</strong>
              <span>سنوات خبرة تدريس</span>
            </div>
            <div>
              <strong>2020</strong>
              <span>تخرج من جامعة الأزهر</span>
            </div>
          </div>
        </motion.div>
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: reduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: reduceMotion ? 0.01 : 0.5,
            ease: "easeOut",
            delay: 0.08,
          }}
        >
          <div className="hero-photo-stage">
            <div className="hero-electron-orbit electron-orbit-one" />
            <div className="hero-electron-orbit electron-orbit-two" />
            <div className="hero-electron-orbit electron-orbit-three" />
            <PhysicsFormulaCard
              className="physics-float-newton"
              formula="F = ma"
              label="قانون نيوتن الثاني"
              symbol="∑"
            />
            <PhysicsFormulaCard
              className="physics-float-motion"
              formula="v = u + at"
              label="معادلة الحركة"
              symbol="↗"
            />
            <span
              className="physics-floating-symbol symbol-atom"
              aria-hidden="true"
            >
              ⚛
            </span>
            <span
              className="physics-floating-symbol symbol-pi"
              aria-hidden="true"
            >
              π
            </span>
            <span
              className="physics-floating-symbol symbol-sigma"
              aria-hidden="true"
            >
              Σ
            </span>
            <span
              className="physics-floating-symbol symbol-vector"
              aria-hidden="true"
            >
              v⃗
            </span>
            <div className="hero-photo-frame">
              <img src="/images/df.png" alt="الأستاذ علاء في الصف" />
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}

export default Hero;
