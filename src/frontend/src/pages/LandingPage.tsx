import { Button } from "@/components/ui/button";
import { Lock, Shield, Upload, Users } from "lucide-react";
import { motion } from "motion/react";
import Footer from "../components/Footer";

interface LandingPageProps {
  onLogin: () => void;
  isLoggingIn: boolean;
}

export default function LandingPage({
  onLogin,
  isLoggingIn,
}: LandingPageProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-accent text-primary rounded-full px-3 py-1 mb-6">
                <Lock className="h-3 w-3" />
                Private &amp; Invite-Only
              </span>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-foreground mb-5">
                Your private
                <span className="text-primary"> photo vault</span>
                <br />
                with friends
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-md">
                A secure, exclusive space to share your favorite moments with
                the people you trust. Only approved members can join.
              </p>
              <Button
                size="lg"
                onClick={onLogin}
                disabled={isLoggingIn}
                className="rounded-xl px-8 py-6 text-base font-semibold shadow-feature"
                data-ocid="landing.primary_button"
              >
                {isLoggingIn ? "Connecting..." : "Login / Sign Up"}
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="rounded-2xl overflow-hidden shadow-feature border border-border"
            >
              <img
                src="/assets/generated/hero-photo-vault.dim_600x450.png"
                alt="App interface showing a grid of shared photos"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section className="bg-accent/40 py-20">
          <div className="mx-auto max-w-[1200px] px-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-foreground mb-3">
                Built for your inner circle
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Share photos privately with friends who matter, with full
                control over who can join.
              </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: <Shield className="h-6 w-6 text-primary" />,
                  title: "Admin Approval",
                  desc: "The admin reviews every join request. Only trusted friends get access to your gallery.",
                },
                {
                  icon: <Upload className="h-6 w-6 text-primary" />,
                  title: "Easy Uploads",
                  desc: "Approved members can upload photos instantly with progress tracking and custom titles.",
                },
                {
                  icon: <Users className="h-6 w-6 text-primary" />,
                  title: "Friends Only",
                  desc: "No strangers, no public access. Just you and your hand-picked circle of friends.",
                },
              ].map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-card rounded-2xl p-6 border border-border shadow-card"
                >
                  <div className="h-11 w-11 rounded-xl bg-accent flex items-center justify-center mb-4">
                    {f.icon}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-[1200px] px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to join your friends?
            </h2>
            <p className="text-muted-foreground mb-8">
              Log in and request access. The admin will review your application.
            </p>
            <Button
              size="lg"
              onClick={onLogin}
              disabled={isLoggingIn}
              className="rounded-xl px-8 py-6 text-base font-semibold"
              data-ocid="landing.secondary_button"
            >
              {isLoggingIn ? "Connecting..." : "Get Started"}
            </Button>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
