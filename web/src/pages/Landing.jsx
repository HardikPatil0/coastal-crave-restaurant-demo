import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  Star,
  MapPin,
  Clock,
  PhoneCall,
  ChefHat,
  Sparkles,
  ShieldCheck,
  Utensils,
  Leaf,
  Wine,
  BadgeCheck,
  ChevronDown,
  Waves,
} from "lucide-react";


export default function Landing() {
  const [activeCat, setActiveCat] = useState("Chef Specials");
  const [openFaq, setOpenFaq] = useState(0);

  const [showTop, setShowTop] = useState(false);

  const [scrollProgress, setScrollProgress] = useState(0);

useEffect(() => {
  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight;
    const winHeight = window.innerHeight;

    const totalScrollable = docHeight - winHeight;
    const progress = totalScrollable > 0 ? (scrollTop / totalScrollable) * 100 : 0;

    setScrollProgress(progress);
  };

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  return () => window.removeEventListener("scroll", handleScroll);
}, []);


useEffect(() => {
  const onScroll = () => {
    setShowTop(window.scrollY > 500);
  };

  window.addEventListener("scroll", onScroll);
  onScroll();

  return () => window.removeEventListener("scroll", onScroll);
}, []);

  const categories = useMemo(
    () => [
      "Chef Specials",
      "Starters",
      "Main Course",
      "Desserts",
      "Mocktails",
      "Kids",
    ],
    []
  );

  const menuData = useMemo(
    () => ({
      "Chef Specials": [
        {
          name: "Lemon Butter Prawns Bowl",
          desc: "Juicy prawns, herbed rice, citrus glaze — premium and light.",
          tag: "Signature",
        },
        {
          name: "Coastal Pepper Chicken Grill",
          desc: "Smoky grilled chicken with pepper masala and mint dressing.",
          tag: "Chef Pick",
        },
        {
          name: "Classic Fish Fry Plate",
          desc: "Crispy outside, tender inside — served with tangy dip.",
          tag: "Top Rated",
        },
      ],
      Starters: [
        {
          name: "Crispy Corn & Chilli",
          desc: "Crispy corn, chilli flakes, light seasoning.",
          tag: "Veg",
        },
        {
          name: "BBQ Wings",
          desc: "Smoky wings, BBQ glaze, creamy dip.",
          tag: "Hot",
        },
        {
          name: "Garlic Mushroom Toss",
          desc: "Pan-fried mushrooms, garlic butter, herbs.",
          tag: "New",
        },
      ],
      "Main Course": [
        {
          name: "Butter Garlic Prawns Curry",
          desc: "Rich coastal gravy with prawns and steamed rice.",
          tag: "Best Seller",
        },
        {
          name: "Paneer Coconut Curry",
          desc: "Creamy coconut base with soft paneer cubes.",
          tag: "Veg",
        },
        {
          name: "Coastal Special Biryani",
          desc: "Aromatic rice, slow cooked masala, raita.",
          tag: "Trending",
        },
      ],
      Desserts: [
        {
          name: "Chocolate Lava Cake",
          desc: "Warm chocolate center with vanilla scoop.",
          tag: "Classic",
        },
        {
          name: "Mango Cheesecake",
          desc: "Smooth cheesecake with mango glaze.",
          tag: "Signature",
        },
        {
          name: "Caramel Custard",
          desc: "Soft custard with caramel finish.",
          tag: "Light",
        },
      ],
      Mocktails: [
        {
          name: "Blue Lagoon Fizz",
          desc: "Citrus + soda + ocean freshness.",
          tag: "Fresh",
        },
        {
          name: "Mint Mojito",
          desc: "Mint, lemon, ice — classic refresh.",
          tag: "Best",
        },
        {
          name: "Berry Wave",
          desc: "Mixed berries, chilled sweetness.",
          tag: "New",
        },
      ],
      Kids: [
        {
          name: "Mini Cheese Pizza",
          desc: "Cheesy, soft, kids favorite.",
          tag: "Kids",
        },
        {
          name: "French Fries Bowl",
          desc: "Crispy fries with dip.",
          tag: "Kids",
        },
        {
          name: "Chocolate Milkshake",
          desc: "Sweet, thick, chilled.",
          tag: "Kids",
        },
      ],
    }),
    []
  );

  const testimonials = [
    {
      name: "Riya Sharma",
      role: "Family Dinner",
      text: "The ambience feels premium and the seafood tastes super fresh. Loved it.",
      rating: 5,
    },
    {
      name: "Aditya Patil",
      role: "Date Night",
      text: "Clean modern vibe. Chef specials are amazing and mocktails are perfect.",
      rating: 5,
    },
    {
      name: "Sneha Kulkarni",
      role: "Weekend Visit",
      text: "Very aesthetic place. Service was fast and the taste was excellent.",
      rating: 4,
    },
  ];

  const faqs = [
    {
      q: "Do you take table reservations?",
      a: "Yes. You can call directly and reserve your table in less than 10 seconds.",
    },
    {
      q: "Do you have veg options?",
      a: "Yes. We have veg starters, main course, and desserts as well.",
    },
    {
      q: "Is this a demo website?",
      a: "Yes. This is a freelancing demo landing page to show restaurant owners a premium design.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f7fbff] pb-20 text-zinc-900 md:pb-0">
      {/* Top Announcement */}
      <div className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs text-zinc-600">
          <p className="flex items-center gap-2">
            <Sparkles size={14} className="text-sky-600" />
            Coastal Crave • Seafood • Grill • Modern Café
          </p>
          <p className="hidden sm:block">
            Open Today: 12:00 PM – 12:30 AM • Call for booking
          </p>
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-sky-600 to-cyan-500 text-white shadow">
              <Waves size={18} />
            </div>

            <div className="leading-tight">
              <p className="text-[17px] font-extrabold tracking-tight text-zinc-900">
                Coastal Crave
              </p>
              <p className="text-[12px] font-medium tracking-wide text-zinc-500">
                Premium Coastal Dining
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-2 md:flex">
            <a
              href="#story"
              className="rounded-full px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 transition"
            >
              Story
            </a>
            <a
              href="#menu"
              className="rounded-full px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 transition"
            >
              Menu
            </a>
            <a
              href="#gallery"
              className="rounded-full px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 transition"
            >
              Gallery
            </a>
            <a
              href="#reviews"
              className="rounded-full px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 transition"
            >
              Reviews
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="tel:+919999999999"
              className="hidden items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-50 transition sm:inline-flex"
            >
              <PhoneCall size={16} />
              Call
            </a>

            <a
              href="#reserve"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800 transition"
            >
              Reserve <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </header>

      {/* Scroll Progress Bar */}
<div className="sticky top-[73px] z-40 h-[3px] w-full bg-transparent">
  <div
    className="h-full bg-sky-700 transition-[width] duration-75"
    style={{ width: `${scrollProgress}%` }}
  />
</div>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-12 md:items-center">
          {/* Left */}
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs text-zinc-600">
              <BadgeCheck size={14} className="text-sky-600" />
              Fresh Catch • Premium Plating • Clean Ambience
            </div>

            <h1 className="mt-6 text-[38px] font-extrabold leading-[1.08] tracking-tight text-zinc-900 sm:text-[46px] md:text-[60px]">
              A modern coastal dining{" "}
              <span className="text-sky-700">experience</span>.
            </h1>

            <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.7] text-zinc-600 sm:text-[16px]">
              Coastal Crave brings together fresh seafood, smoky grills, and a
              premium café vibe — designed for families, couples, and food
              lovers.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#menu"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800 transition"
              >
                Explore Menu
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </a>

              <a
                href="#gallery"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-50 transition"
              >
                View Gallery
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-zinc-600">
              <div className="flex items-center gap-2">
                <Star className="text-sky-700" size={18} />
                <span>
                  <span className="font-semibold text-zinc-900">4.8</span>{" "}
                  Rating (1,900+ Reviews)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="text-sky-700" size={18} />
                <span>Palghar • Main Road</span>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="text-sky-700" size={18} />
                <span>Open till 12:30 AM</span>
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { k: "8+", v: "Years Serving" },
                { k: "120+", v: "Menu Items" },
                { k: "2K+", v: "Happy Customers" },
              ].map((x) => (
                <div
                  key={x.v}
                  className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm"
                >
                  <p className="text-2xl font-extrabold text-zinc-900">{x.k}</p>
                  <p className="mt-1 text-sm text-zinc-600">{x.v}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right cards */}
          <div className="md:col-span-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-semibold text-zinc-900">Chef’s Note</p>
                <p className="mt-2 text-[13px] leading-[1.7] text-zinc-600 sm:text-[14px]">
                  We focus on premium plating, consistent taste, and a clean
                  dining experience. This demo layout is built to impress
                  restaurant owners instantly.
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
                  <ChefHat size={16} className="text-sky-700" />
                  Head Chef • Coastal Crave
                </div>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-semibold text-zinc-900">
                  Hygiene & Quality
                </p>
                <div className="mt-4 space-y-3 text-[13px] text-zinc-600 sm:text-[14px]">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={16} className="text-sky-700" />
                    Fresh ingredients daily
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={16} className="text-sky-700" />
                    Clean kitchen standards
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={16} className="text-sky-700" />
                    Fast service & premium vibe
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm md:col-span-2">
                <p className="text-sm font-semibold text-zinc-900">
                  Perfect for every occasion
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {[
                    { icon: <Wine size={16} />, label: "Date Night" },
                    { icon: <Leaf size={16} />, label: "Family Dinner" },
                    { icon: <Utensils size={16} />, label: "Celebrations" },
                  ].map((x) => (
                    <div
                      key={x.label}
                      className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700"
                    >
                      <span className="text-sky-700">{x.icon}</span>
                      {x.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center text-xs text-zinc-500">
              <ChevronDown size={16} className="mr-2" />
              Scroll for menu, gallery & booking
            </div>
          </div>
        </div>
      </section>

      {/* STORY */}
     <section
  id="story"
  className="scroll-mt-24 border-t border-zinc-200 bg-white"
>
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-[26px] font-extrabold tracking-tight text-zinc-900 sm:text-[30px] md:text-[36px]">
                The story behind Coastal Crave
              </h2>
              <p className="mt-4 max-w-[70ch] text-[14px] leading-[1.7] text-zinc-600 sm:text-[15px]">
                Coastal Crave is a modern restaurant concept built around fresh
                seafood, premium ambience, and strong branding. This landing
                page is structured to build trust and make customers take
                action.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "Premium Brand Look",
                    desc: "Clean layout, modern typography, high trust UI.",
                  },
                  {
                    title: "Conversion Focused",
                    desc: "Strong CTA sections to call & reserve quickly.",
                  },
                  {
                    title: "Fast & Mobile Ready",
                    desc: "Optimized layout for phones and quick browsing.",
                  },
                  {
                    title: "Perfect for Local SEO",
                    desc: "Location + reviews + menu improves local ranking.",
                  },
                ].map((x) => (
                  <div
                    key={x.title}
                    className="rounded-3xl border border-zinc-200 bg-[#f7fbff] p-5"
                  >
                    <p className="text-sm font-semibold text-zinc-900">
                      {x.title}
                    </p>
                    <p className="mt-2 text-[13px] leading-[1.7] text-zinc-600 sm:text-[14px]">
                      {x.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-gradient-to-b from-sky-100 to-white p-8">
              <p className="text-xs font-semibold text-sky-700">BRAND PROMISE</p>
              <h3 className="mt-3 text-[22px] font-extrabold tracking-tight text-zinc-900 sm:text-[26px]">
                “Fresh. Clean. Premium.”
              </h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-zinc-600 sm:text-[15px]">
                A restaurant website should feel premium and trustworthy. This
                page is designed to make customers feel confident before they
                visit.
              </p>

              <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-4 text-[13px] leading-[1.7] text-zinc-600 sm:text-[14px]">
                Tip: Restaurant owners love websites that show reviews, menu,
                and booking options clearly.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MENU */}
    <section
  id="menu"
  className="scroll-mt-24 mx-auto max-w-7xl px-4 py-16"
>

        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-[26px] font-extrabold tracking-tight text-zinc-900 sm:text-[30px] md:text-[36px]">
              Explore menu
            </h2>
            <p className="mt-2 max-w-[70ch] text-[14px] leading-[1.7] text-zinc-600 sm:text-[15px]">
              Categories are designed like a real restaurant website — making it
              longer and more premium.
            </p>
          </div>

          <a
            href="#reserve"
            className="inline-flex items-center gap-2 rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800 transition"
          >
            Book Table <ArrowRight size={16} />
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => {
            const active = c === activeCat;
            return (
              <button
                key={c}
                onClick={() => setActiveCat(c)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-sky-700 text-white"
                    : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {menuData[activeCat].map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-[15px] font-bold tracking-tight text-zinc-900 sm:text-[16px]">
                  {item.name}
                </p>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                  {item.tag}
                </span>
              </div>
              <p className="mt-2 text-[13px] leading-[1.7] text-zinc-600 sm:text-[14px]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
     {/* GALLERY */}
<section id="gallery" className="border-t border-zinc-200 bg-white">
  <div className="mx-auto max-w-7xl px-4 py-16">
    <h2 className="text-[26px] font-extrabold tracking-tight text-zinc-900 sm:text-[30px] md:text-[36px]">
      Gallery that sells the vibe
    </h2>
    <p className="mt-2 max-w-[70ch] text-[14px] leading-[1.7] text-zinc-600 sm:text-[15px]">
      Real-looking food photos make customers instantly trust the restaurant.
      This section is designed to look premium and modern.
    </p>

    <div className="mt-10 grid gap-4 md:grid-cols-12">
      {[
        {
          title: "Signature Seafood Platter",
          subtitle: "Fresh catch • Premium plating",
          span: "md:col-span-7",
          img: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1400&q=80",
        },
        {
          title: "Coastal Curry Bowl",
          subtitle: "Creamy • Spicy • Comfort",
          span: "md:col-span-5",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRng_iDxO4zRBbu4vGrT_-OAv0tdiOh7LiuWQ&s",
        },
        {
          title: "Mocktails & Café Drinks",
          subtitle: "Refreshing • Aesthetic",
          span: "md:col-span-5",
          img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1400&q=80",
        },
        {
          title: "Live Grill Experience",
          subtitle: "Smoky • Hot • Fresh",
          span: "md:col-span-7",
          img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1400&q=80",
        },
      ].map((x) => (
        <div
          key={x.title}
          className={`${x.span} group relative overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100`}
        >
          <img
            src={x.img}
            alt={x.title}
            className="h-64 w-full object-cover transition duration-500 group-hover:scale-[1.06] md:h-[280px]"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent opacity-95" />

          {/* Text */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <p className="text-[15px] font-bold tracking-tight text-white sm:text-[16px]">
              {x.title}
            </p>
            <p className="mt-1 text-[13px] text-white/85 sm:text-[14px]">
              {x.subtitle}
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
              View Photo <ArrowRight size={14} />
            </div>
          </div>
        </div>
      ))}
    </div>
    {/* WhatsApp Floating Button */}
<a
  href="https://wa.me/919999999999?text=Hi%20Coastal%20Crave!%20I%20want%20to%20book%20a%20table%20today.%20Please%20share%20available%20time%20slots."
  target="_blank"
  rel="noreferrer"
  className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-green-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.03] hover:bg-green-600 active:scale-95"
>
  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
    <PhoneCall size={18} />
  </span>
  WhatsApp Booking
</a>

  </div>
</section>

      {/* REVIEWS */}
      <section
  id="reviews"
  className="scroll-mt-24 mx-auto max-w-7xl px-4 py-16"
>

        <h2 className="text-[26px] font-extrabold tracking-tight text-zinc-900 sm:text-[30px] md:text-[36px]">
          Customer reviews
        </h2>
        <p className="mt-2 max-w-[70ch] text-[14px] leading-[1.7] text-zinc-600 sm:text-[15px]">
          Reviews build trust quickly — perfect for local restaurants.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((r) => (
            <div
              key={r.name}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-900">{r.name}</p>
                  <p className="text-xs text-zinc-500">{r.role}</p>
                </div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-sky-700" />
                  ))}
                </div>
              </div>

              <p className="mt-3 text-[13px] leading-[1.75] text-zinc-600 sm:text-[14px]">
                {r.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* RESERVE */}
     <section
  id="reserve"
  className="scroll-mt-24 border-t border-zinc-200 bg-white"
>

        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid gap-10 md:grid-cols-2 md:items-start">
            <div>
              <h2 className="text-[26px] font-extrabold tracking-tight text-zinc-900 sm:text-[30px] md:text-[36px]">
                Reserve your table
              </h2>
              <p className="mt-2 max-w-[70ch] text-[14px] leading-[1.7] text-zinc-600 sm:text-[15px]">
                This is demo UI booking form. In real project we can connect
                WhatsApp booking or backend booking.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Fast booking CTA for conversions",
                  "Works perfectly on mobile",
                  "Sanity integration possible anytime",
                ].map((t) => (
                  <div
                    key={t}
                    className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-[#f7fbff] p-4 text-sm text-zinc-700"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-xl bg-sky-700 text-white">
                      <BadgeCheck size={16} />
                    </span>
                    {t}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-[#f7fbff] p-6 md:p-8">
              <p className="text-sm font-semibold text-zinc-900">
                Booking Details
              </p>

              <form className="mt-6 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-zinc-600">
                    Full Name
                  </label>
                  <input
                    className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-sky-700"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-600">
                    Phone Number
                  </label>
                  <input
                    className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-sky-700"
                    placeholder="+91 9XXXXXXXXX"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-zinc-600">
                      Date
                    </label>
                    <input
                      type="date"
                      className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-sky-700"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-600">
                      Guests
                    </label>
                    <select className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-sky-700">
                      <option value="2">2 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="6">6 Guests</option>
                      <option value="8">8 Guests</option>
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  className="w-full rounded-2xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800 transition"
                >
                  Send Booking Request
                </button>

                <a
                  href="tel:+919999999999"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-50 transition"
                >
                  <PhoneCall size={16} />
                  Call Restaurant
                </a>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-[26px] font-extrabold tracking-tight text-zinc-900 sm:text-[30px] md:text-[36px]">
          Frequently asked questions
        </h2>
        <p className="mt-2 max-w-[70ch] text-[14px] leading-[1.7] text-zinc-600 sm:text-[15px]">
          This makes the landing page longer and more complete.
        </p>

        <div className="mt-10 space-y-3">
          {faqs.map((f, idx) => {
            const open = openFaq === idx;
            return (
              <button
                key={f.q}
                onClick={() => setOpenFaq(open ? -1 : idx)}
                className="w-full rounded-3xl border border-zinc-200 bg-white p-6 text-left hover:bg-zinc-50 transition"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-semibold text-zinc-900">{f.q}</p>
                  <span
                    className={`rounded-full border border-zinc-200 bg-white p-2 transition ${
                      open ? "rotate-180" : ""
                    }`}
                  >
                    <ChevronDown size={16} className="text-sky-700" />
                  </span>
                </div>

                {open && (
                  <p className="mt-3 text-[13px] leading-[1.75] text-zinc-600 sm:text-[14px]">
                    {f.a}
                  </p>
                )}
              </button>
            );
          })}

          {/* Mobile Bottom Action Bar */}
<div className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-200 bg-white/90 backdrop-blur-md md:hidden">
  <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
    {/* Call */}
    <a
      href="tel:+919999999999"
      className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-3 text-sm font-semibold text-zinc-900 shadow-sm active:scale-95 transition"
    >
      <PhoneCall size={16} />
      Call
    </a>

    {/* WhatsApp */}
    <a
      href="https://wa.me/919999999999?text=Hi%20Coastal%20Crave!%20I%20want%20to%20book%20a%20table%20today.%20Please%20share%20available%20time%20slots."
      target="_blank"
      rel="noreferrer"
      className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-green-500 px-3 py-3 text-sm font-semibold text-white shadow active:scale-95 transition hover:bg-green-600"
    >
      WhatsApp
    </a>

    {/* Reserve */}
    <a
      href="#reserve"
      className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-3 py-3 text-sm font-semibold text-white shadow active:scale-95 transition hover:bg-zinc-800"
    >
      Reserve
      <ArrowRight size={16} />
    </a>
  </div>
</div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <p className="text-lg font-extrabold text-zinc-900">
                Coastal Crave
              </p>
              <p className="mt-2 text-sm text-zinc-600">
                Palghar • Main Road • Open till 12:30 AM
              </p>
              <p className="mt-4 text-xs text-zinc-500">
                Premium demo landing page by Hardik Patil (Freelancer)
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-zinc-900">Quick Links</p>
              <div className="mt-3 space-y-2 text-sm text-zinc-600">
                <a className="block hover:text-zinc-900" href="#menu">
                  Menu
                </a>
                <a className="block hover:text-zinc-900" href="#gallery">
                  Gallery
                </a>
                <a className="block hover:text-zinc-900" href="#reserve">
                  Reserve
                </a>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-zinc-900">Contact</p>
              <div className="mt-3 space-y-2 text-sm text-zinc-600">
                <p className="flex items-center gap-2">
                  <MapPin size={16} className="text-sky-700" />
                  Palghar, Maharashtra
                </p>
                <p className="flex items-center gap-2">
                  <PhoneCall size={16} className="text-sky-700" />
                  +91 99999 99999
                </p>
                <p className="flex items-center gap-2">
                  <Clock size={16} className="text-sky-700" />
                  12 PM – 12:30 AM
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-zinc-200 pt-6 text-xs text-zinc-500">
            © {new Date().getFullYear()} Coastal Crave. All rights reserved.
          </div>
        </div>
      </footer>
      {/* Back To Top Button */}
<button
  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
  className={`fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 shadow-lg transition ${
    showTop ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-3"
  }`}
>
  <span className="grid h-9 w-9 place-items-center rounded-full bg-sky-700 text-white">
    <ArrowUp size={18} />
  </span>
  Top
</button>

    </div>
    
  );
}
