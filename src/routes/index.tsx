import { createFileRoute } from "@tanstack/react-router";

import {
  Scissors,
  Sparkles,
  Phone,
  MapPin,
  Clock,
  Star,
  Award,
  Users,
  Heart,
  ShieldCheck,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import logoAsset from "@/assets/logo.png.asset.json";
import heroAsset from "@/assets/hero.png.asset.json";
import galleryClient1 from "@/assets/gallery-client-1.png.asset.json";
import galleryClient2 from "@/assets/gallery-client-2.png.asset.json";
import galleryClient3 from "@/assets/gallery-client-3.png.asset.json";
import galleryClient4 from "@/assets/gallery-client-4.png.asset.json";
import galleryClient5 from "@/assets/gallery-client-5.png.asset.json";
import galleryClient6 from "@/assets/gallery-client-6.png.asset.json";
import galleryClient7 from "@/assets/gallery-client-7.png.asset.json";
import galleryClient8 from "@/assets/gallery-client-8.png.asset.json";
import galleryClient9 from "@/assets/gallery-client-9.png.asset.json";
import galleryClient10 from "@/assets/gallery-client-10.png.asset.json";
import galleryClient11 from "@/assets/gallery-client-11.png.asset.json";
import galleryClient12 from "@/assets/gallery-client-12.png.asset.json";
import galleryClient13 from "@/assets/gallery-client-13.png.asset.json";
import galleryClient14 from "@/assets/gallery-client-14.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Executive Barbershop & Spa — Premium Grooming in Stanleytown, West Bank Demerara" },
      { name: "description", content: "Where style meets relaxation. Premium men's haircuts, fades, beard grooming and spa treatments in Stanleytown. Book your appointment today." },
    ],
  }),
  component: Index,
});

const PHONE = "+5926749425";
const PHONE_DISPLAY = "+592 674-9425";
const LANDLINE = "+5925035580";
const LANDLINE_DISPLAY = "592-503-5580";
const WHATSAPP = `https://wa.me/${PHONE.replace("+", "")}`;

const barberServices = [
  { name: "Cut", prices: ["$1,500", "$2,000", "$2,500"] },
  { name: "Line Up", prices: ["$1,000", "$1,500", "$2,000"] },
  { name: "Shave", prices: ["—", "—", "$1,000"] },
  { name: "Fibre", prices: ["—", "—", "$1,000"] },
  { name: "Eyebrow", prices: ["—", "—", "$1,000"] },
  { name: "Beard Treatment", prices: ["—", "—", "$2,000"] },
  { name: "Hair Design", prices: ["—", "—", "Starts @ $500"] },
];

const spaServices = [
  { name: "Full Facial", price: "$5,000" },
  { name: "Hot Towel", price: "$2,500" },
  { name: "Pedicure", price: "$6,000" },
  { name: "Manicure", price: "$2,500" },
  { name: "Hair Wash", price: "$2,500" },
  { name: "Hair Plaiting", price: "Starts @ $2,500" },
];

const reasons = [
  { title: "Premium Experience", desc: "Every visit feels like an upgrade." },
  { title: "Master Barbers", desc: "Skilled, trained and passionate professionals." },
  { title: "Spotless Studio", desc: "Clean, modern and welcoming environment." },
  { title: "Personalized Service", desc: "We listen, we tailor, we deliver." },
  { title: "Convenient Location", desc: "Right in the heart of Stanleytown." },
  { title: "Open Every Day", desc: "Walk in or book — we're ready for you." },
];

const reviews = [
  { name: "Marcus T.", text: "Best fade I've ever had. The whole experience felt premium from start to finish.", rating: 5 },
  { name: "Devon R.", text: "Clean shop, great vibes, and the beard trim was unmatched. I won't go anywhere else.", rating: 5 },
  { name: "Aaron S.", text: "Took my son for his first cut. The team made him feel like a king. We're regulars now.", rating: 5 },
  { name: "Jamal K.", text: "The facial after my haircut was the most relaxing thing I've done all year. Highly recommended.", rating: 5 },
];

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <TrustBadges />
      <Services />
      <WhyUs />
      <Gallery />
      <Reviews />
      <FinalCTA />
      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <img src={logoAsset.url} alt="Executive Barbershop & Spa" className="h-12 w-12 rounded-full object-cover ring-1 ring-primary/40" />
          <div className="hidden sm:block">
            <div className="font-display text-lg font-bold leading-none text-gradient-gold">EXECUTIVE</div>
            <div className="text-[10px] tracking-[0.3em] text-accent">BARBERSHOP & SPA</div>
          </div>
        </div>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#services" className="hover:text-primary">Services</a>
          <a href="#why" className="hover:text-primary">Why Us</a>
          <a href="#gallery" className="hover:text-primary">Gallery</a>
          <a href="#reviews" className="hover:text-primary">Reviews</a>
        </nav>
        <a
          href={`tel:${PHONE}`}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-4 py-2 text-sm font-semibold text-primary-foreground shadow-gold transition hover:opacity-90"
        >
          <Phone className="h-4 w-4" /> Call Now
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute -top-40 -right-20 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-[500px] w-[500px] rounded-full bg-accent/10 blur-3xl" />
      </div>
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-primary">
            <Sparkles className="h-3 w-3" /> Stanleytown · WBD, Guyana
          </div>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            Where Style Meets <span className="text-gradient-gold">Relaxation</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Experience premium barbering and grooming services designed to help you look sharp, feel refreshed, and leave with confidence.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <div className="relative">
              <img
                src={heroAsset.url}
                alt="Fresh haircut at Executive Barbershop"
                className="aspect-[4/5] w-full rounded-2xl object-cover shadow-luxe sm:aspect-[3/4]"
                width={600}
                height={750}
              />
              <div className="absolute -bottom-4 -right-4 rounded-xl border border-primary/30 bg-card/90 px-4 py-3 backdrop-blur">
                <div className="flex items-center gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <div className="mt-1 text-[11px] text-muted-foreground">500+ happy clients</div>
              </div>
            </div>
            <div className="hidden flex-col gap-3 sm:flex">
              <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-5 py-3 text-sm font-semibold text-primary-foreground shadow-gold">
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a href={WHATSAPP} className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-5 py-3 text-sm font-semibold text-accent hover:bg-accent/20">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Contact / Booking Form */}
        <div id="book" className="relative rounded-3xl border border-primary/20 bg-card/80 p-6 shadow-luxe backdrop-blur sm:p-8">
          <div className="absolute -inset-px -z-10 rounded-3xl bg-gradient-gold opacity-20 blur" />
          <h2 className="font-display text-2xl font-bold">Book Your Chair</h2>
          <p className="mt-1 text-sm text-muted-foreground">Fill in the form below and we'll confirm via WhatsApp.</p>

          <div className="mt-6 overflow-hidden rounded-xl border border-border bg-background/40">
            <iframe
              src="https://whatsform.com/fLmMKs"
              title="Book your appointment"
              width="100%"
              height="600"
              frameBorder="0"
              loading="lazy"
              allow="clipboard-write; web-share"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[600px] w-full bg-white"
            />
          </div>
          <div className="mt-4 flex flex-col items-center gap-2 text-center text-xs text-muted-foreground">
            <p>Form not loading?</p>
            <a
              href="https://whatsform.com/fLmMKs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-5 py-2 text-sm font-semibold text-primary-foreground shadow-gold"
            >
              Open booking form
            </a>
            <p className="mt-1">
              Or call <a href={`tel:${PHONE}`} className="font-semibold text-primary">{PHONE_DISPLAY}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}


function TrustBadges() {
  const items = [
    { icon: Star, label: "5-Star Rated" },
    { icon: Users, label: "500+ Clients" },
    { icon: Award, label: "Master Barbers" },
    { icon: ShieldCheck, label: "Spotless Studio" },
    { icon: Clock, label: "Open Daily" },
  ];
  return (
    <section className="border-y border-border/50 bg-card/40 py-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-around gap-6 px-6">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3">
            <Icon className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Price List</span>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Services & <span className="text-gradient-gold">Pricing</span></h2>
          <p className="mt-4 text-muted-foreground">Transparent pricing for every chair. Appointments start at <span className="font-semibold text-primary">$500</span>.</p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Barber Services */}
          <div className="rounded-2xl border border-border bg-card p-8 shadow-luxe">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Scissors className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl font-bold">Barber Services</h3>
            </div>
            <div className="mt-6 grid grid-cols-[1fr_auto_auto_auto] gap-x-4 gap-y-3 text-sm">
              <div></div>
              <div className="text-xs font-semibold uppercase tracking-wider text-accent text-right">Pri.</div>
              <div className="text-xs font-semibold uppercase tracking-wider text-accent text-right">Sec.</div>
              <div className="text-xs font-semibold uppercase tracking-wider text-accent text-right">Adult</div>
              {barberServices.map((s) => (
                <div key={s.name} className="contents">
                  <div className="border-t border-border/50 pt-3 font-medium text-foreground">{s.name}</div>
                  <div className="border-t border-border/50 pt-3 text-right text-muted-foreground">{s.prices[0]}</div>
                  <div className="border-t border-border/50 pt-3 text-right text-muted-foreground">{s.prices[1]}</div>
                  <div className="border-t border-border/50 pt-3 text-right font-semibold text-primary">{s.prices[2]}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Spa Services */}
          <div className="rounded-2xl border border-border bg-card p-8 shadow-luxe">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl font-bold">Spa Services</h3>
            </div>
            <div className="mt-6 space-y-3 text-sm">
              {spaServices.map((s) => (
                <div key={s.name} className="flex items-center justify-between border-t border-border/50 pt-3">
                  <span className="font-medium text-foreground">{s.name}</span>
                  <span className="font-semibold text-primary">{s.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">Pri. = Primary (younger kids) · Sec. = Secondary (older kids) · Adult = standard rate</p>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why" className="relative overflow-hidden border-y border-border/50 bg-card/30 py-24 lg:py-32">
      <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Why Executive</span>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">More Than a Cut. <br />A <span className="text-gradient-gold">Statement.</span></h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            We've redefined what grooming means in Stanleytown — pairing precision barbering with elevated spa rituals to deliver an experience that's distinctly Executive.
          </p>
          <a href="#book" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-semibold text-primary-foreground shadow-gold">
            Reserve Your Visit <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <div key={r.title} className="rounded-xl border border-border bg-background/60 p-5">
              <div className="flex items-center gap-2 text-primary">
                <span className="font-display text-lg font-bold">0{i + 1}</span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold">{r.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const images = [
    { src: heroAsset.url, alt: "Fresh fade at Executive", span: "sm:col-span-2 lg:col-span-2 lg:row-span-2" },
    { src: galleryClient8.url, alt: "Curly textured haircut with clean fade and sculpted beard", span: "lg:row-span-2" },
    { src: galleryClient9.url, alt: "Creative heart braid design viewed from the back" },
    { src: galleryClient10.url, alt: "Top view of a detailed braided pattern on short hair" },
    { src: galleryClient11.url, alt: "Long stitch braids styled neatly down the back", span: "lg:row-span-2" },
    { src: galleryClient12.url, alt: "Blonde and brown boho braids shown from the back", span: "sm:col-span-2" },
    { src: galleryClient13.url, alt: "Front angled view of patterned braids with warm brown highlights" },
    { src: galleryClient14.url, alt: "Top view of clean curved cornrow pattern with crisp parts", span: "lg:row-span-2" },
    { src: galleryClient7.url, alt: "Client with neat cornrows and sharp beard lineup" },
    { src: galleryClient1.url, alt: "High top haircut with sharp lineup in the barber chair" },
    { src: galleryClient2.url, alt: "Clean taper fade and beard shape up on adult client" },
    { src: galleryClient3.url, alt: "Wave haircut with crisp front lineup" },
    { src: galleryClient4.url, alt: "Young client with fresh retwist and edged lineup" },
    { src: galleryClient5.url, alt: "Braided style shown in a black and white studio portrait" },
    { src: galleryClient6.url, alt: "Finished braided hairstyle in a black and white barbershop portrait" },
  ];
  return (
    <section id="gallery" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">The Gallery</span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">More Fresh Styles. <span className="text-gradient-gold">More Real Clients.</span></h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">Your newest braid work and fade shots are now added to the gallery showcase.</p>
        </div>
        <div className="mt-12 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[240px]">
          {images.map((img, i) => (
            <div key={i} className={`group relative overflow-hidden rounded-2xl border border-border/60 bg-card ${img.span ?? ""}`}>
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-50" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="border-y border-border/50 bg-card/30 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">What Clients Say</span>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Trusted by the <span className="text-gradient-gold">Sharpest</span> in Stanleytown</h2>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <figure key={r.name} className="flex h-full flex-col rounded-2xl border border-border bg-background/60 p-6">
              <div className="flex gap-1 text-primary">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">"{r.text}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-gold font-display font-bold text-primary-foreground">
                  {r.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold">{r.name}</div>
                  <div className="text-xs text-muted-foreground">Verified Client</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background" />
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Sparkles className="mx-auto h-10 w-10 text-primary" />
        <h2 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-6xl">
          Ready to <span className="text-gradient-gold">Look Sharp?</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          Book your chair at Executive Barbershop & Spa today — and discover why we're Stanleytown' premier grooming destination.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#book" className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-8 py-4 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-gold">
            Book Appointment <ArrowRight className="h-4 w-4" />
          </a>
          <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-card px-8 py-4 text-sm font-bold uppercase tracking-wider text-foreground hover:bg-primary/10">
            <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-card/60 py-12">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src={logoAsset.url} alt="Executive Barbershop & Spa" className="h-10 w-10 rounded-full object-cover" />
            <div>
              <div className="font-display font-bold text-gradient-gold">EXECUTIVE</div>
              <div className="text-[9px] tracking-[0.3em] text-accent">BARBERSHOP & SPA</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Premium grooming and spa services on the West Bank Demerara.</p>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">Visit</h4>
          <div className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            Lot 8 Church Street, Stanleytown, West Bank Demerara, Guyana
          </div>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">Hours</h4>
          <div className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            Open Daily · Closes 8:00 PM
          </div>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">Contact</h4>
          <div className="mt-4 space-y-2 text-sm">
            <a href={`tel:${PHONE}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary">
              <Phone className="h-4 w-4 text-primary" /> {PHONE_DISPLAY}
            </a>
            <a href={`tel:${LANDLINE}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary">
              <Phone className="h-4 w-4 text-primary" /> {LANDLINE_DISPLAY} (Landline)
            </a>
            <a href={WHATSAPP} className="flex items-center gap-2 text-muted-foreground hover:text-accent">
              <MessageCircle className="h-4 w-4 text-accent" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-border px-6 pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Executive Barbershop & Spa. All rights reserved.
      </div>
    </footer>
  );
}
