import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Check,
  Dumbbell,
  Award,
  ClipboardList,
  Sparkles,
  Utensils,
  TrendingUp,
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Youtube,
  ChevronDown,
  Star,
} from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import hero from "@/assets/hero.asset.json";
import gym from "@/assets/gym.asset.json";
import progress from "@/assets/progress.asset.json";
import { programs, plans, trainers } from "@/lib/fitness-content";
import { enquirySchema } from "@/lib/enquiry-schema";
import { submitEnquiry } from "@/lib/enquiries.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AS FITNESS | Unleash Your Inner Strength" },
      {
        name: "description",
        content:
          "Premium training. Expert coaching. Discover your strongest self at AS FITNESS. Explore programs and memberships from ₹999 per month.",
      },
      { property: "og:title", content: "AS FITNESS | Unleash Your Inner Strength" },
      {
        property: "og:description",
        content: "Discipline. Power. Transformation. A premium fitness experience.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: hero.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: hero.url },
    ],
  }),
  component: FitnessWebsite,
});
const navigation = ["Home", "About", "Programs", "Trainers", "Membership", "Contact"];
function Logo() {
  return (
    <a href="#home" className="brand" aria-label="AS FITNESS home">
      <svg viewBox="0 0 50 44" aria-hidden="true">
        <path
          d="M3 36 20 7h8L11 36H3Zm13-11h16l-4 7H12l4-7ZM29 7h18l-4 7H30l-4 7h14l-9 15H15l4-7h9l3-5H17L29 7Z"
          fill="currentColor"
        />
      </svg>
      <span>
        AS <strong>FITNESS</strong>
        <small>THE PURSUIT OF STRONGER</small>
      </span>
    </a>
  );
}
function SectionHeading({
  label,
  children,
  description,
}: {
  label: string;
  children: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span />
        {label}
      </p>
      <h2>{children}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
function FitnessWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [program, setProgram] = useState("");
  const [activeProgram, setActiveProgram] = useState<(typeof programs)[number] | null>(null);
  const [socialNotice, setSocialNotice] = useState(false);
  const [formError, setFormError] = useState("");
  const send = useServerFn(submitEnquiry);
  const enquiry = useMutation({ mutationFn: send });
  useEffect(() => {
    setHydrated(true);
    const onScroll = () => setScrolled(window.scrollY > 35);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);
  function choose(value: string) {
    setProgram(value);
    enquiry.reset();
    setMenuOpen(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Please check your details.");
      return;
    }
    enquiry.mutate({ data: parsed.data });
  }
  const benefits = [
    [
      Dumbbell,
      "World-Class Equipment",
      "Precision-engineered equipment. Built for serious performance.",
    ],
    [
      Award,
      "Certified Professional Trainers",
      "Expert knowledge. Unwavering support. Coaching that makes a difference.",
    ],
    [
      ClipboardList,
      "Personalized Workout Plans",
      "Purposeful training designed around your body and your ambitions.",
    ],
    [
      Sparkles,
      "Premium Training Environment",
      "An elevated space to focus, recharge, and become your best.",
    ],
    [
      Utensils,
      "Nutrition Guidance",
      "Fuel your progress with a balanced approach to everyday nutrition.",
    ],
    [
      TrendingUp,
      "Result-Oriented Programs",
      "A clear path forward. Progress you can feel, inside and out.",
    ],
  ] as const;
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner">
          <Logo />
          <nav aria-label="Main navigation">
            {navigation.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={item === "Home" ? "active" : ""}
              >
                {item}
              </a>
            ))}
          </nav>
          <a className="button button-gold nav-join" href="#membership">
            JOIN NOW <ArrowUpRight size={15} />
          </a>
          {hydrated && (
            <button
              className="menu-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          )}
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
                {item}
              </a>
            ))}
            <a href="#membership" onClick={() => setMenuOpen(false)}>
              JOIN NOW ↗
            </a>
          </nav>
        )}
      </header>
      <main id="main">
        <section id="home" className="hero">
          <img
            className="hero-photo"
            src={hero.url}
            width={1792}
            height={1008}
            fetchPriority="high"
            alt="Athlete lifting a barbell in a dramatically lit gym"
          />
          <div className="hero-shade" />
          <div className="hero-content container">
            <p className="eyebrow">
              <span /> MORE THAN A GYM. A MINDSET.
            </p>
            <h1>
              UNLEASH YOUR
              <br />
              INNER <em>STRENGTH.</em>
            </h1>
            <p className="hero-subtitle">DISCIPLINE. POWER. TRANSFORMATION.</p>
            <p className="hero-description">
              Your journey to greatness starts here. Train harder,
              <br className="desktop-break" /> become stronger, and redefine your limits with AS
              FITNESS.
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href="#membership">
                START YOUR JOURNEY <ArrowUpRight size={18} />
              </a>
              <a className="button button-outline" href="#programs">
                EXPLORE PROGRAMS <ArrowRight size={18} />
              </a>
            </div>
            <div className="hero-proof">
              <span className="proof-stars">★★★★★</span>
              <span>
                <strong>1,500+</strong> members. One pursuit of greatness.
              </span>
            </div>
          </div>
          <div className="hero-bottom container">
            <a href="#about" className="scroll-cue">
              <span className="mouse" /> SCROLL TO DISCOVER
            </a>
            <span className="hero-location">
              BUILT FOR THE COMMITTED. <span>DESIGNED FOR YOU.</span>
            </span>
          </div>
        </section>
        <div className="statement-strip">
          <span>TRAIN HARD.</span>
          <i>✦</i>
          <span>STAY DISCIPLINED.</span>
          <i>✦</i>
          <span>BE UNSTOPPABLE.</span>
          <i>✦</i>
          <span>AS FITNESS.</span>
          <i>✦</i>
        </div>
        <section id="about" className="section container about-grid reveal">
          <div className="about-image">
            <img
              src={gym.url}
              alt="Premium gym with professional equipment and expansive windows"
              width={1472}
              height={1104}
              loading="lazy"
            />
            <div className="image-corner" />
            <div className="experience-badge">
              <strong>
                10<span>+</span>
              </strong>
              <span>
                YEARS OF
                <br />
                EXCELLENCE
              </span>
            </div>
            <span className="image-caption">A SPACE TO BECOME MORE.</span>
          </div>
          <div>
            <SectionHeading label="THE AS FITNESS PHILOSOPHY">
              WE DON'T JUST BUILD BODIES.
              <br />
              <em>WE BUILD LEGACIES.</em>
            </SectionHeading>
            <p className="body-copy">
              AS FITNESS is more than a gym. It's a destination for individuals who believe in
              discipline, consistency, and personal transformation.
            </p>
            <p className="body-copy">
              Experience premium facilities, expert coaching, and a fitness environment designed to
              bring out your strongest self.
            </p>
            <div className="stats">
              <div>
                <strong>
                  1500<span>+</span>
                </strong>
                <small>HAPPY MEMBERS</small>
              </div>
              <div>
                <strong>
                  15<span>+</span>
                </strong>
                <small>EXPERT TRAINERS</small>
              </div>
              <div>
                <strong>
                  10<span>+</span>
                </strong>
                <small>YEARS OF EXCELLENCE</small>
              </div>
            </div>
            <a className="text-link" href="#why">
              DISCOVER THE DIFFERENCE <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
        <section id="programs" className="section section-surface">
          <div className="container">
            <div className="heading-row reveal">
              <SectionHeading label="OUR PROGRAMS">
                TRAIN WITH <em>PURPOSE.</em>
              </SectionHeading>
              <p>
                Whatever your goal. Whatever your starting point.
                <br />
                There's a stronger version of you waiting.
              </p>
            </div>
            <div className="program-grid">
              {programs.map((p, i) => (
                <button
                  className="program-card reveal"
                  key={p.name}
                  onClick={() => setActiveProgram(p)}
                  aria-label={`Explore ${p.name}`}
                >
                  <img src={p.image} alt={p.name} width={512} height={512} loading="lazy" />
                  <div className="program-shade" />
                  <span className="program-number">0{i + 1}</span>
                  <div className="program-content">
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                    <span className="program-link">
                      EXPLORE PROGRAM <ArrowUpRight size={18} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
        <section id="why" className="section container reveal">
          <SectionHeading
            label="THE AS FITNESS ADVANTAGE"
            description="Excellence isn't an extra. It's our standard."
          >
            THE DIFFERENCE IS
            <br />
            IN THE <em>DETAILS.</em>
          </SectionHeading>
          <div className="benefits-grid">
            {benefits.map(([Icon, title, desc]) => (
              <div className="benefit" key={title}>
                <Icon size={30} strokeWidth={1.3} />
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="trainers" className="section section-surface">
          <div className="container">
            <div className="heading-row reveal">
              <SectionHeading label="THE PEOPLE BEHIND YOUR PROGRESS">
                TRAIN WITH <em>THE BEST.</em>
              </SectionHeading>
              <p>
                Driven by passion. Backed by expertise.
                <br />
                Committed to your transformation.
              </p>
            </div>
            <div className="trainer-grid">
              {trainers.map((t) => (
                <article className="trainer-card reveal" key={t.name}>
                  <div className="trainer-image">
                    <img
                      src={t.image}
                      width={512}
                      height={1024}
                      loading="lazy"
                      alt={`Sample trainer ${t.name}`}
                    />
                    <button
                      aria-label={`${t.name} Instagram information`}
                      onClick={() => setSocialNotice(true)}
                    >
                      <Instagram size={19} />
                    </button>
                  </div>
                  <p className="trainer-specialty">{t.role}</p>
                  <h3>{t.name}</h3>
                  <p>{t.experience}</p>
                </article>
              ))}
            </div>
            <p className="sample-note">
              Sample trainer profiles and generated portraits. Replace with your actual team before
              publishing.
            </p>
          </div>
        </section>
        <section id="membership" className="section container">
          <div className="center-heading reveal">
            <SectionHeading
              label="MEMBERSHIP PLANS"
              description="Your commitment deserves an exceptional experience. Choose your path."
            >
              INVEST IN <em>YOURSELF.</em>
            </SectionHeading>
          </div>
          <div className="membership-grid">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`membership-card reveal ${plan.name === "Pro" ? "recommended" : ""}`}
              >
                {plan.name === "Pro" && (
                  <div className="recommended-label">THE MOST POPULAR CHOICE</div>
                )}
                <p className="plan-name">{plan.name}</p>
                <p className="plan-description">
                  {plan.name === "Basic"
                    ? "The foundation for a stronger you."
                    : plan.name === "Pro"
                      ? "Elevate your training. Unlock more."
                      : "An uncompromising fitness experience."}
                </p>
                <div className="price">
                  ₹{plan.price.toLocaleString("en-IN")}
                  <span>/ MONTH</span>
                </div>
                <div className="plan-divider" />
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={17} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  className={`button ${plan.name === "Pro" ? "button-gold" : "button-outline"}`}
                  onClick={() => choose(`${plan.name} membership`)}
                  aria-label={`Join ${plan.name}`}
                >
                  JOIN NOW <ArrowUpRight size={18} />
                </button>
              </article>
            ))}
          </div>
          <p className="membership-note">
            Not sure which plan is right for you?{" "}
            <a href="#contact">
              Let's find your fit. <ArrowUpRight size={13} />
            </a>
          </p>
        </section>
        <section id="transformations" className="section section-surface">
          <div className="container reveal">
            <SectionHeading label="THE PURSUIT OF PROGRESS">
              YOUR TRANSFORMATION
              <br />
              <em>STARTS TODAY.</em>
            </SectionHeading>
            <div className="progress-grid">
              {["Strength. Confidence. A new mindset.", "Stronger every day. Inside and out."].map(
                (title, i) => (
                  <article key={title}>
                    <div className="progress-image">
                      <img
                        src={progress.url}
                        loading="lazy"
                        width={1760}
                        height={880}
                        alt="Generated illustration of fitness progress, not actual member results"
                        style={{
                          width: "200%",
                          maxWidth: "none",
                          transform: `translateX(-${i * 50}%)`,
                        }}
                      />
                      <span className="before-label">BEFORE</span>
                      <span className="after-label">AFTER</span>
                    </div>
                    <h3>{title}</h3>
                    <p className="sample-note">ILLUSTRATIVE SAMPLE · NOT ACTUAL MEMBER RESULTS</p>
                  </article>
                ),
              )}
            </div>
            <p className="sample-note">
              Generated examples only. Individual outcomes vary. Add genuine, consented member
              progress photos here.
            </p>
          </div>
        </section>
        <section className="section container reveal">
          <div className="center-heading">
            <SectionHeading label="VOICES OF OUR COMMUNITY">
              REAL PEOPLE.
              <br />
              <em>REAL RESULTS.</em>
            </SectionHeading>
          </div>
          <div className="testimonial-grid">
            {[
              {
                name: "Rahul Kapoor",
                role: "Strength training",
                text: "The environment pushes me to show up and give my best. The coaching has completely changed the way I train.",
              },
              {
                name: "Priya Nair",
                role: "Personal training",
                text: "For the first time, I have a plan that feels made for me. I feel stronger, more confident, and excited to keep going.",
              },
              {
                name: "Aditya Singh",
                role: "Functional fitness",
                text: "From the equipment to the attention to detail, everything feels a level above. Training has become the best part of my day.",
              },
            ].map((t, i) => (
              <article className="testimonial" key={t.name}>
                <div className="rating" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, j) => (
                    <Star key={j} size={14} fill="currentColor" />
                  ))}
                </div>
                <blockquote>“{t.text}”</blockquote>
                <div className="testimonial-person">
                  <img
                    src={trainers[i]?.image}
                    alt="Generated sample member portrait"
                    width={44}
                    height={44}
                    loading="lazy"
                  />
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                  <span className="quote-mark">”</span>
                </div>
              </article>
            ))}
          </div>
          <p className="sample-note">
            Editable sample testimonials and generated portraits — not verified member reviews.
          </p>
        </section>
        <section className="cta">
          <img src={gym.url} alt="" width={1472} height={1104} loading="lazy" />
          <div className="cta-shade" />
          <div className="container reveal">
            <p className="eyebrow">NO EXCUSES. NO LIMITS.</p>
            <h2>
              STOP WAITING.
              <br />
              <em>START TRANSFORMING.</em>
            </h2>
            <p>Your strongest version is waiting. Take the first step with AS FITNESS today.</p>
            <a className="button button-gold" href="#membership">
              JOIN AS FITNESS NOW <ArrowUpRight size={19} />
            </a>
          </div>
        </section>
        <section id="contact" className="section container contact-grid reveal">
          <div>
            <SectionHeading label="YOUR NEXT CHAPTER STARTS HERE">
              LET'S GET STRONGER
              <br />
              <em>TOGETHER.</em>
            </SectionHeading>
            <p className="body-copy">
              Have a question? Ready to take the first step?
              <br />
              We're here to help you find your strength.
            </p>
            <p className="sample-note contact-sample">
              CONTACT DETAILS BELOW ARE EDITABLE PLACEHOLDERS.
            </p>
            <div className="contact-details">
              <div>
                <MapPin />
                <span>
                  <strong>VISIT US</strong>Gym address to be confirmed
                </span>
              </div>
              <div>
                <Phone />
                <span>
                  <strong>CALL US</strong>Phone number to be confirmed
                </span>
              </div>
              <div>
                <Mail />
                <span>
                  <strong>EMAIL US</strong>Email address to be confirmed
                </span>
              </div>
              <div>
                <Clock />
                <span>
                  <strong>OPENING HOURS</strong>Opening hours to be confirmed
                </span>
              </div>
            </div>
            <div className="map-placeholder">
              <MapPin size={25} />
              <span>YOUR NEXT DESTINATION</span>
              <small>Google Maps will appear here once your gym address is added.</small>
            </div>
            <div className="social-links">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <button
                  key={i}
                  onClick={() => setSocialNotice(true)}
                  aria-label={`${["Instagram", "Facebook", "YouTube"][i]} information`}
                >
                  <Icon size={19} />
                </button>
              ))}
            </div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <h3>MAKE YOUR FIRST MOVE.</h3>
            <p>Tell us a little about yourself. Let's begin.</p>
            <div className="form-row">
              <label>
                Full Name
                <input
                  name="name"
                  placeholder="Your full name"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                />
              </label>
              <label>
                Email Address
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  maxLength={254}
                  autoComplete="email"
                />
              </label>
            </div>
            <label>
              Phone Number
              <input
                name="phone"
                type="tel"
                placeholder="Your phone number"
                required
                maxLength={20}
                autoComplete="tel"
              />
            </label>
            <label>
              Interested Program
              <div className="select-wrap">
                <select
                  name="program"
                  aria-label="Interested Program"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  required
                >
                  <option value="">Select a program or membership</option>
                  {programs.map((p) => (
                    <option key={p.name}>{p.name}</option>
                  ))}
                  {plans.map((p) => (
                    <option key={p.name}>{p.name} membership</option>
                  ))}
                </select>
                <ChevronDown size={17} />
              </div>
            </label>
            <label>
              Message
              <textarea
                name="message"
                placeholder="Tell us about your goals…"
                rows={4}
                maxLength={2000}
              />
            </label>
            <label className="honeypot" aria-hidden="true">
              Leave this empty
              <input name="trap" tabIndex={-1} autoComplete="off" />
            </label>
            <button className="button button-gold" type="submit" disabled={enquiry.isPending}>
              {enquiry.isPending ? "SENDING…" : "LET’S GET STARTED"} <ArrowUpRight size={18} />
            </button>
            {enquiry.isSuccess && enquiry.data.ok && (
              <p className="form-success" role="status">
                Your enquiry has been received. Thank you for taking the first step with AS FITNESS.
              </p>
            )}
            {(formError || enquiry.isError || (enquiry.isSuccess && !enquiry.data.ok)) && (
              <p className="form-error" role="alert">
                {formError || "Your enquiry could not be saved. Please try again."}
              </p>
            )}
            <p className="form-privacy">
              Your details are used to respond to your fitness enquiry.
            </p>
          </form>
        </section>
      </main>
      <footer>
        <div className="container footer-grid">
          <div>
            <Logo />
            <p>
              More than a gym. A mindset.
              <br />
              Built for your pursuit of greatness.
            </p>
          </div>
          <div>
            <h4>EXPLORE</h4>
            {navigation.slice(1).map((n) => (
              <a href={`#${n.toLowerCase()}`} key={n}>
                {n}
              </a>
            ))}
          </div>
          <div>
            <h4>OUR PROGRAMS</h4>
            {programs.map((p) => (
              <button key={p.name} onClick={() => setActiveProgram(p)}>
                {p.name}
              </button>
            ))}
          </div>
          <div>
            <h4>STAY CONNECTED</h4>
            <p>Your next chapter starts here.</p>
            <a className="text-link" href="#contact">
              GET IN TOUCH <ArrowUpRight size={16} />
            </a>
            <div className="social-links">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <button
                  key={i}
                  onClick={() => setSocialNotice(true)}
                  aria-label={`Footer ${["Instagram", "Facebook", "YouTube"][i]} information`}
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 AS FITNESS. All Rights Reserved.</span>
          <span>DISCIPLINE. POWER. TRANSFORMATION.</span>
          <a href="#home">
            BACK TO TOP <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>
      <Dialog.Root open={!!activeProgram} onOpenChange={(open) => !open && setActiveProgram(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="dialog-content">
            <Dialog.Close className="dialog-close" aria-label="Close program details">
              <X />
            </Dialog.Close>
            {activeProgram && (
              <>
                <img src={activeProgram.image} width={512} height={512} alt={activeProgram.name} />
                <p className="eyebrow">FIND YOUR PURPOSE</p>
                <Dialog.Title>{activeProgram.name}</Dialog.Title>
                <Dialog.Description>{activeProgram.detail}</Dialog.Description>
                <button
                  className="button button-gold"
                  onClick={() => {
                    choose(activeProgram.name);
                    setActiveProgram(null);
                  }}
                >
                  ENQUIRE ABOUT THIS PROGRAM <ArrowUpRight size={18} />
                </button>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <Dialog.Root open={socialNotice} onOpenChange={setSocialNotice}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="dialog-content social-dialog">
            <Dialog.Close className="dialog-close" aria-label="Close social information">
              <X />
            </Dialog.Close>
            <Dialog.Title>STAY CONNECTED.</Dialog.Title>
            <Dialog.Description>
              Official AS FITNESS social profiles will be added here. These sample profiles are not
              linked to real accounts yet.
            </Dialog.Description>
            <Dialog.Close className="button button-gold">
              GOT IT <Check size={18} />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
