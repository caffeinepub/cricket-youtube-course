import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CheckCircle2,
  DollarSign,
  Lightbulb,
  MessageCircle,
  Scissors,
  Youtube,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Youtube,
    title: "YouTube Channel Setup",
    desc: "Learn how to create a professional cricket YouTube channel from scratch — branding, art, and channel optimization.",
    tag: "Foundation",
  },
  {
    icon: Lightbulb,
    title: "Video Ideas",
    desc: "Best cricket video ideas that get views — match analysis, player breakdowns, highlights, and trending formats.",
    tag: "Content",
  },
  {
    icon: Scissors,
    title: "Editing & Thumbnail",
    desc: "How to edit cricket videos and create viral thumbnails that drive clicks and keep viewers watching.",
    tag: "Production",
  },
  {
    icon: DollarSign,
    title: "Monetization",
    desc: "How to earn money from YouTube cricket content — AdSense, sponsorships, memberships, and merchandise.",
    tag: "Revenue",
  },
];

const testimonials = [
  {
    name: "Rahul S.",
    channel: "Cricket Pulse India",
    text: "Went from 0 to 10K subscribers in 3 months using these exact strategies. Game changer!",
    stars: 5,
  },
  {
    name: "Priya M.",
    channel: "Women's Cricket Zone",
    text: "The thumbnail secrets alone were worth ₹299. My CTR doubled in 2 weeks!",
    stars: 5,
  },
  {
    name: "Arjun K.",
    channel: "T20 Highlights Hub",
    text: "Super practical content, no fluff. Started monetizing after just 6 weeks!",
    stars: 5,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function App() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <div className="min-h-screen bg-background font-body flex flex-col">
      {/* ── HEADER ── */}
      <header className="bg-primary text-primary-foreground relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, transparent, transparent 12px, rgba(255,255,255,0.15) 12px, rgba(255,255,255,0.15) 14px)",
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-14 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-4 bg-accent text-accent-foreground font-semibold text-xs tracking-widest uppercase px-3 py-1">
              🏏 Cricket Creator Program
            </Badge>
            <h1 className="font-display text-4xl md:text-6xl font-extrabold leading-tight mb-4 tracking-tight">
              Cricket YouTube
              <br />
              <span className="text-accent">Growth Course</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-xl mx-auto mb-8 leading-relaxed">
              Learn How to Start &amp; Grow a Cricket YouTube Channel — from
              setup to monetization.
            </p>
            <a
              href="https://wa.me/919798974233"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="course.primary_button"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:brightness-110 active:scale-95 transition-all duration-200"
            >
              <MessageCircle className="w-5 h-5" />
              Get Instant Access — ₹299
            </a>
          </motion.div>
        </div>

        {/* Hero image */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 pb-0">
          <motion.img
            src="/assets/generated/cricket-hero.dim_1200x400.jpg"
            alt="Cricket batsman in action at a stadium"
            className="w-full rounded-t-2xl object-cover shadow-2xl"
            style={{ maxHeight: 400 }}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </div>
      </header>

      <main className="flex-1">
        {/* ── STATS STRIP ── */}
        <section className="bg-primary/5 border-b border-border">
          <div className="max-w-5xl mx-auto px-6 py-6 flex flex-wrap justify-center gap-10 text-center">
            {[
              { value: "4+", label: "In-depth Modules" },
              { value: "500+", label: "Students Enrolled" },
              { value: "₹299", label: "One-time Fee" },
              { value: "Lifetime", label: "Access" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl font-extrabold text-primary">
                  {s.value}
                </div>
                <div className="text-muted-foreground text-sm mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              What You'll Learn
            </h2>
            <p className="text-muted-foreground text-lg max-w-lg mx-auto">
              Everything you need to build and grow a cricket channel that
              actually earns.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                variants={itemVariants}
                data-ocid={`feature.card.${i + 1}`}
              >
                <Card className="h-full border border-border shadow-card hover:shadow-lg hover:-translate-y-1 transition-all duration-200 bg-card">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <f.icon className="w-5 h-5 text-primary" />
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-xs font-semibold"
                      >
                        {f.tag}
                      </Badge>
                    </div>
                    <CardTitle className="font-display text-xl font-bold text-card-foreground">
                      {f.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {f.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ── WHAT'S INCLUDED ── */}
        <section className="bg-primary/5 border-y border-border">
          <div className="max-w-5xl mx-auto px-6 py-14">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-10"
            >
              <h2 className="font-display text-3xl font-bold mb-2">
                Everything Included
              </h2>
              <p className="text-muted-foreground">
                No hidden fees. No upsells. Just results.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "Step-by-step channel setup guide",
                "50+ proven video ideas for cricket",
                "Free editing tools walkthrough",
                "Thumbnail template pack",
                "Monetization roadmap",
                "WhatsApp support group",
              ].map((item, i) => (
                <motion.div
                  key={item}
                  className="flex items-start gap-3 bg-card rounded-xl px-4 py-3 border border-border shadow-xs"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                >
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="font-display text-3xl font-bold mb-2">
              Student Success Stories
            </h2>
            <p className="text-muted-foreground">
              Real results from real cricket creators.
            </p>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                variants={itemVariants}
                data-ocid={`testimonials.item.${i + 1}`}
              >
                <Card className="h-full border border-border shadow-card bg-card">
                  <CardContent className="pt-6">
                    <div
                      className="flex gap-0.5 mb-3 text-accent"
                      aria-label="5 stars"
                    >
                      {"★★★★★"}
                    </div>
                    <p className="text-foreground leading-relaxed mb-4 italic">
                      "{t.text}"
                    </p>
                    <div>
                      <div className="font-semibold text-sm">{t.name}</div>
                      <div className="text-muted-foreground text-xs">
                        {t.channel}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ── PURCHASE CARD ── */}
        <section className="max-w-5xl mx-auto px-6 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <Card className="w-full max-w-md border-2 border-primary shadow-2xl bg-card text-center overflow-hidden">
              <div className="bg-primary px-6 py-5">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Zap className="w-5 h-5 text-accent" />
                  <span className="font-display text-primary-foreground text-lg font-bold">
                    Full Course Access
                  </span>
                </div>
                <p className="text-primary-foreground/70 text-sm">
                  Everything you need to go from 0 to monetized
                </p>
              </div>
              <CardContent className="px-8 py-8">
                <div className="mb-2 text-muted-foreground text-sm line-through">
                  ₹999
                </div>
                <div className="font-display text-6xl font-extrabold text-primary mb-1">
                  ₹299
                </div>
                <div className="text-muted-foreground text-sm mb-6">
                  One-time payment · Lifetime access
                </div>

                <a
                  href="https://wa.me/919798974233"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="course.primary_button"
                  className="flex items-center justify-center gap-2 w-full bg-accent text-accent-foreground font-bold text-lg py-4 rounded-xl shadow-lg hover:brightness-110 active:scale-95 transition-all duration-200"
                >
                  <MessageCircle className="w-5 h-5" />
                  Buy Course on WhatsApp
                </a>

                <div className="mt-4 text-xs text-muted-foreground">
                  WhatsApp: <span className="font-semibold">9798974233</span>
                </div>

                {/* PhonePe QR Code */}
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-sm font-semibold text-foreground mb-3">
                    Ya PhonePe se seedha pay karein
                  </p>
                  <img
                    src="/assets/uploads/AccountQRCodeIndia-Post-Payment-Bank-1762_DARK_THEME-1.png"
                    alt="PhonePe QR Code - Salim Ansari"
                    className="mx-auto rounded-xl shadow-md"
                    style={{ maxWidth: 220 }}
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    Scan &amp; Pay using PhonePe App
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-foreground text-background">
        <div className="max-w-5xl mx-auto px-6 py-10 text-center">
          <div className="font-display text-xl font-bold mb-2">
            Cricket YouTube Growth Course
          </div>
          <p className="text-background/70 mb-3">
            Start Your Cricket YouTube Journey Today 🚀
          </p>
          <a
            href="https://wa.me/919798974233"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="footer.link"
            className="inline-flex items-center gap-2 text-accent font-semibold hover:underline text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Contact / WhatsApp: 9798974233
          </a>
          <div className="mt-6 pt-6 border-t border-background/20 text-background/40 text-xs">
            © {year}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-background/70 transition-colors"
            >
              Built with love using caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
