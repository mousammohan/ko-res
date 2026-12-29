"use client";

/**
 * KŌREN — restored 1:1 from the original single-file site, in Next.js/TypeScript.
 * Same design, sections, menu, copy, images and animations (hero stripes drift,
 * noodle art, letter/word reveals, dish/sticker/values/gallery reveals, panel
 * clip scrub, .move parallax, wheel gallery, drawer, page wipe, roll hover).
 */
import { useEffect, useRef, useState } from "react";
import { categories, menu } from "../lib/menu";
// Images are real WebP files (public/img, alpha preserved so product cutouts
// have no background), referenced directly so the browser fetches them in
// parallel with the page — critical ones are preloaded in layout.tsx —
// instead of popping in after a lazy JS chunk loads.
const imgSrc = (id: string) => "/ko-res/img/" + id + ".svg";
import { editorial } from "../lib/editorial";

const NAME = "KŌREN";
const SHORT = "KŌ";
const EMAIL = "hello@koren.example";
const SOCIALS: Record<string, string> = {
  Instagram: "https://www.instagram.com/",
  Facebook: "https://www.facebook.com/",
  X: "https://x.com/",
};

// slug -> [label, heading, intro, image, theme]
const PAGES: Record<string, string[]> = {
  "404": ["Page missing", "Off the menu.", "We couldn’t find that page. Come back to the table.", "detail0", "red"],
  "": ["Home", "Contemporary Japanese dining", "A seat at our table, from the first cut of sashimi to the last drop of broth."],
  "about-us": ["About", "A restaurant built around the table.", "Our kitchen brings Japanese techniques to the ingredients arriving at the market each morning.", "people0", "cream"],
  menu: ["Menu", "Japanese flavor, modern soul.", "Discover a collection of Japanese dishes shaped by the seasons and a love of bold flavors.", "noodles", "cream"],
  "our-team": ["Team", "The people of Kōren.", "From the welcome at the door to the last pour of tea, every detail is a team effort.", "people1", "cream"],
  journal: ["Journal", "Stories from our kitchen.", "Notes from the pass, recipes from the team and a closer look at the food we love.", "detail1", "green"],
  "our-chefs": ["Our Chefs", "The people behind every plate.", "Meet the cooks exploring the possibilities of a single ingredient.", "people1", "cream"],
  "privet-dining": ["Private Dining", "Your table. Your occasion.", "Gather your favorite people for an evening built around a shared menu.", "people2", "cream"],
  gallery: ["Gallery", "Inside Kōren.", "Take a look around our dining room and meet the kitchen on the other side of the counter.", "detail0", "green"],
  events: ["Events", "Gather around something good.", "From sake tastings to late-night noodle suppers, our events bring the kitchen a little closer.", "guest0", "cream"],
  "kōren-catering": ["Catering", "Bring Kōren to your table.", "A selection of sharing plates and hand rolls for gatherings beyond our dining room.", "food2", "cream"],
  location: ["Location", "Find your Kōren.", "Plan a visit to the dining room and ask about accessible seating.", "detail0", "red"],
  "kōren-gift-cards": ["Gift Cards", "Give the gift of a great evening.", "Share the pleasure of dinner together, from a quick bowl to a full tasting menu.", "food3", "cream"],
  "special-experiences": ["Special Experiences", "Something special, just for you.", "Get closer to the craft at a counter dinner or a hands-on workshop.", "guest1", "green"],
  testimonial: ["Testimonials", "Loved around the table.", "A few words from our demonstration guests.", "pepper", "cream"],
  "join-kōren": ["Careers", "Build something great with us.", "Come cook, pour and welcome guests with the team at Kōren.", "people1", "green"],
  "press-media": ["Press & Media", "Kōren in the spotlight.", "A collection of media resources, kitchen notes and photography.", "detail2", "red"],
  faq: ["FAQ", "Everything you need to know.", "Answers about reservations, dietary requests and private dining.", "detail3", "cream"],
  contact: ["Contact", "Reserve your Kōren experience.", "Choose a date and tell us about your party.", "people3", "green"],
  privacy: ["Privacy Policy", "Your privacy.", "The demo validates your details locally. It does not store or send reservation information.", "detail3", "green"],
  terms: ["Terms of Service", "Terms of service.", "This concept site illustrates a dining experience. Sample prices, events and seating times are for demonstration only.", "food0", "cream"],
  cookies: ["Cookie Policy", "Cookie policy.", "This demonstration uses no advertising or analytics cookies. External sites have their own policies.", "detail2", "cream"],
  "journal/the-art-of-the-perfect-burger": ["The art of the perfect burger", "The art of the perfect burger.", "A Japanese twist on a classic starts with a thin brush of miso butter.", "food3", "cream"],
  "journal/5-japanese-ingredients-we-love": ["Five Japanese ingredients", "Five ingredients we love.", "A short tour of the pantry, from kombu to yuzu.", "detail3", "green"],
  "journal/behind-the-kōren-kitchen": ["Behind the kitchen", "Behind the kitchen.", "Follow the rhythm of prep from the first stockpot to the last ticket.", "people1", "cream"],
  "journal/understanding-umami": ["Understanding umami", "Understanding umami.", "A fifth taste hiding in plain sight in a clear bowl of dashi.", "detail0", "green"],
};
const NAV = Object.keys(PAGES).filter(
  (s) => s !== "404" && !s.startsWith("journal/") && !["terms", "privacy", "cookies"].includes(s)
);
const reduced = () =>
  typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- small pieces, exactly as the original ---------- */
function Roll({ label }: { label: string }) {
  return (
    <span className="roll" aria-label={label}>
      {Array.from(label).map((c, i) => (
        <span key={i} aria-hidden="true" data-copy={c} style={{ transitionDelay: i * 12 + "ms" }}>
          {c === " " ? "\u00a0" : c}
        </span>
      ))}
    </span>
  );
}
function Sticker({ to, label }: { to: string; label: string }) {
  return (
    <a className="sticker" href={to.startsWith("#") ? to : "?page=" + to}>
      <Roll label={label} />
    </a>
  );
}
function Img({ id, alt = "", className = "", eager = false }: { id: string; alt?: string; className?: string; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      width={id === "noodles" ? 1024 : id === "people3" ? 1536 : 627}
      height={id === "noodles" ? 1536 : id === "people3" ? 1024 : 627}
      draggable={false}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding={eager ? "sync" : "async"}
      className={className}
      src={imgSrc(id)}
      alt={alt}
    />
  );
}
function Copy({ children }: { children: string }) {
  const words = children.trim().split(/\s+/);
  return (
    <p>
      {words.map((w, i) => (
        <span key={i}>
          <span className="copyWord">{w}</span>{" "}
        </span>
      ))}
    </p>
  );
}
function Heading({ text, main = false }: { text: string; main?: boolean }) {
  const Tag = (main ? "h1" : "h2") as "h1" | "h2";
  const r = text.replace(/kōren/gi, NAME);
  return (
    <Tag aria-label={r}>
      {r.split(" ").map((word, i) => (
        <span key={i} aria-hidden="true" className="word">
          {[...word].map((c, j) => (
            <span key={j} className="letter">{c}</span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

/* ---------- header + drawer ---------- */
function Header({ light }: { light: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  function close() {
    const d = ref.current;
    if (!d) return;
    const anim = d.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(100%)" }],
      { duration: reduced() ? 0 : 420, easing: "cubic-bezier(.55,0,.85,.36)", fill: "forwards" }
    );
    anim.onfinish = () => { d.close(); setOpen(false); document.body.style.overflow = ""; };
  }
  function show() {
    const d = ref.current;
    if (!d) return;
    setOpen(true);
    d.showModal();
    document.body.style.overflow = "hidden";
    d.animate(
      [{ transform: "translateX(100%)" }, { transform: "translateX(0)" }],
      { duration: reduced() ? 0 : 650, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }
    );
    if (!reduced())
      d.querySelectorAll("nav .roll").forEach((el, i) =>
        el.animate(
          [{ opacity: 0, transform: "translateY(55px) rotate(6deg)" }, { opacity: 1, transform: "none" }],
          { duration: 630, delay: 130 + i * 33, easing: "cubic-bezier(.22,.7,.1,1)", fill: "backwards" }
        )
      );
  }
  return (
    <>
      <header className={light ? "light" : ""}>
        <div className="wrap flex items-center gap-1.5">
          <a className="logo mr-auto" aria-label={NAME + " home"} href="?page=">{SHORT}</a>
          <a href="?page=contact" className="pill"><Roll label="Reserve a table" /></a>
          <button aria-expanded={open} aria-controls="navigation" onClick={show} className="toggle">
            <Roll label="Menu" />
            <svg width="22" height="20" viewBox="0 0 22 20"><path d="M1 2H21 M1 10H17 M1 18H10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>
      <dialog
        className="drawer" aria-label="Navigation" id="navigation" ref={ref}
        onClose={() => setOpen(false)}
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClick={(e) => { if (e.target === ref.current) close(); }}
      >
        <div>
          <button className="toggle ml-auto" onClick={close}>Close <span aria-hidden="true">✕</span></button>
          <nav>
            {NAV.map((s) => (
              <a key={s} href={"?page=" + s}><Roll label={PAGES[s][0]} /></a>
            ))}
          </nav>
          <a href="?page=contact" className="pill"><Roll label="Reserve a table" /></a>
        </div>
      </dialog>
    </>
  );
}

/* ---------- menu dishes ---------- */
function Dishes({ featured = false }: { featured?: boolean }) {
  const [cat, setCat] = useState(0);
  return (
    <>
      {!featured && (
        <div className="filters flex flex-wrap justify-center" aria-label="Menu categories">
          {categories.map((label, i) => (
            <button key={label} aria-pressed={i === cat} onClick={() => setCat(i)}>{label}</button>
          ))}
        </div>
      )}
      <div className="cards" key={cat}>
        {menu.slice(0, featured ? 4 : undefined)
          .filter((d) => !cat || cat === d.category)
          .map((d) => (
            <a key={d.name} className="dish" href="?page=contact" aria-label={`${d.name}, $${d.price} — Reserve a table`}>
              <Img id={d.image} alt={d.name} eager={featured} />
              <h3>{d.name}</h3>
              <div className="flex items-end justify-between gap-1">
                <span>{!featured && categories[d.category]}</span>
                <h3>${d.price}.00</h3>
              </div>
            </a>
          ))}
      </div>
    </>
  );
}

/* ---------- gallery wheel / grid + viewer ---------- */
const SCENES = [
  "Lanterns above the dining room", "Chef at the open kitchen", "Nigiri at the counter",
  "Timber entrance", "Making noodles by hand", "Ceramics at the table",
];
function Gallery({ compact = false }: { compact?: boolean }) {
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState(0);
  const wheelRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<HTMLDialogElement>(null);
  const startX = useRef(0);
  const move = (d: number) => setIndex((i) => (i + d + SCENES.length) % SCENES.length);
  useEffect(() => {
    if (!compact || reduced()) return;
    const t = setInterval(() => {
      if (!viewerRef.current?.open && !document.hidden &&
          !wheelRef.current?.classList.contains("paused") &&
          !wheelRef.current?.matches(":hover,:focus-within"))
        setTurn((v) => v + 1);
    }, 4000);
    return () => clearInterval(t);
  }, [compact]);
  return (
    <>
      <div ref={wheelRef} className={compact ? "wheel" : "galleryGrid"}
        style={compact ? { rotate: -45 * turn + "deg" } : undefined}>
        {(compact ? [...SCENES, ...SCENES.slice(0, 2)] : SCENES).map((alt, i) => (
          <button key={i}
            onClick={() => { setIndex(i % SCENES.length); viewerRef.current?.showModal(); document.body.style.overflow = "hidden"; }}
            style={compact ? { transform: `rotate(${45 * i}deg) translateY(-100%)` } : undefined}>
            <Img id={"scene" + (i % SCENES.length)} alt={alt} />
          </button>
        ))}
      </div>
      <dialog className="viewer" aria-label="Gallery" ref={viewerRef}
        onClose={() => { document.body.style.overflow = ""; }}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") move(-1); if (e.key === "ArrowRight") move(1); }}
        onPointerDown={(e) => { startX.current = e.clientX; }}
        onPointerUp={(e) => { const d = e.clientX - startX.current; if (Math.abs(d) > 45) move(d < 0 ? 1 : -1); }}>
        <button aria-label="Close gallery" onClick={() => viewerRef.current?.close()}>✕</button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <Img key={index} id={"scene" + index + (index < 3 ? "-large" : "")} alt={SCENES[index]} eager />
        <div className="flex justify-between items-center">
          <button aria-label="Previous" onClick={() => move(-1)}>‹</button>
          {SCENES[index]}
          <button aria-label="Next" onClick={() => move(1)}>›</button>
        </div>
      </dialog>
    </>
  );
}

/* ---------- reviews ---------- */
const REVIEWS: [string, string][] = [
  ["Mia", "The cod fell apart at the touch of my chopsticks. We ordered a second plate before the first was gone."],
  ["Aya", "I could have stayed at the counter all evening watching the chefs shape each piece of sushi."],
  ["June", "The warm bowl of truffle ramen was exactly what I wanted after a long day in the rain."],
  ["Emi", "Our host remembered how we liked our tea. Such a small detail and it made our night."],
];
function Reviews() {
  const [page, setPage] = useState(0);
  return (
    <section className="wrap reviews">
      <Heading text="Loved by those who dine with us" />
      <div className="quotes" key={page}>
        {REVIEWS.slice(page * 2, page * 2 + 2).map(([name, quote], i) => (
          <figure key={name}>
            <div>
              <Img id={"guest" + i} />
              <span aria-label="5 out of 5">★★★★★</span>
              <h3>5/5</h3>
            </div>
            <blockquote>“{quote}”</blockquote>
            <figcaption>{name} · Demo review</figcaption>
          </figure>
        ))}
      </div>
      <button className="toggle mx-auto" onClick={() => setPage(1 - page)}>More reviews ›</button>
    </section>
  );
}

/* ---------- booking ---------- */
function Booking() {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const p = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (new Date(p.date + "T" + p.time) <= new Date()) return setMsg("Please choose a future date and time.");
    setBusy(true); setMsg("");
    await new Promise((r) => setTimeout(r, 650));
    setMsg("Demo complete. No details were sent and no table was booked.");
    setBusy(false);
  }
  return (
    <section id="booking" className="booking cream">
      <form onSubmit={submit} onChange={() => setMsg("")}>
        <Img id="pepper" />
        <h2>Confirm your booking</h2>
        <p>Demo only. No information will be sent or table reserved.</p>
        <label>Name<input name="name" autoComplete="name" required pattern=".*\S.*" title="Enter your name" /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" required placeholder="+1 555 012 1234"
          pattern="(?=(?:[^0-9]*[0-9]){7,15}[^0-9]*$)[+]?[0-9 ()\-]+"
          title="Enter 7 to 15 digits. Spaces, parentheses, hyphens and a leading + are allowed." /></label>
        <label>Date<input name="date" type="date" required min={today} /></label>
        <label>Time
          <select name="time" required defaultValue="">
            <option disabled value="">Select a time</option>
            {["12:00","12:30","13:00","13:30","17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00"].map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label>Number of guests
          <select name="guests" defaultValue={2}>
            {Array.from({ length: 10 }, (_, i) => <option key={i}>{i + 1}</option>)}
          </select>
        </label>
        <label>Special requests (optional)<textarea rows={2} name="requests" /></label>
        <button className="sticker" disabled={busy}><Roll label={busy ? "Checking…" : "Test reservation"} /></button>
        <p role="status">{msg}</p>
      </form>
    </section>
  );
}

/* ---------- home ---------- */
const VALUES: [string, string][] = [
  ["Seasonal ingredients", "Our menu follows the catch and the harvest."],
  ["Japanese craft", "Rice seasoned by hand, broth simmered slowly."],
  ["Warm hospitality", "A familiar welcome, even on your first visit."],
  ["Modern flavors", "A little citrus or chili to lift a classic."],
];
function Home() {
  return (
    <>
      <section className="hero">
        <h1 className="stripes" aria-label={NAME}>
          {[0, 1].map((i) => (
            <span key={i} aria-hidden="true" className="stripe">
              {Array.from({ length: 16 }, (_, j) => <span key={j}>{NAME}</span>)}
            </span>
          ))}
        </h1>
        <div className="fork">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="noodleArt" src={imgSrc("hero")} loading="eager" decoding="sync" sizes="(max-width:767px) 110vw,620px"
            fetchPriority="high" alt="A forkful of noodles coated in red chili sauce" />
        </div>
        <div className="heroActions">
          <Sticker to="menu" label="Explore our menu" />
          <Sticker to="contact" label="Reserve a table" />
        </div>
      </section>

      <section className="wrap panel intro cream">
        <Heading text="Where tradition meets modern taste." />
        <Sticker to="about-us" label="Discover our story" />
        <Img id="people0" className="move" eager alt="Sushi presented on a wooden platter" />
        <Copy>{`At ${NAME}, classic Japanese cooking meets the energy of a modern dining room. We let the seasons lead, from the first slice of fish to the final bowl of rice.`}</Copy>
      </section>

      <section className="wrap panel featured green">
        <Heading text="Crafted with purpose." />
        <Copy>Simple ingredients. Precise techniques. Big flavors, made for sharing at the table.</Copy>
        <div>
          <Dishes featured />
          <Sticker to="menu" label="View full menu" />
        </div>
        <Img id="detail0" className="move" alt="Gyoza with chili and dipping sauce" />
      </section>

      <section className="wrap panel values">
        <Heading text="More than just a meal worth remembering." />
        <Img id="detail1" className="move" alt="Crisp shrimp roll" />
        <Sticker to="menu" label="Explore our menu" />
        <ol>
          {VALUES.map(([title, text], i) => (
            <li key={title}>
              <Img id={"food" + [8, 2, 1, 3][i]} />
              <div><h3>{title}</h3><Copy>{text}</Copy></div>
              <span>0{i + 1}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap panel chef">
        <Heading text="Led by passion. Defined by precision." />
        <Img id="detail2" alt="Fresh noodles" />
        <Img id="people1" alt="Chef tossing vegetables" className="move" />
        <div>
          <Sticker to="our-chefs" label="Meet our chefs" />
          <Copy>Our cooks bring the patience of the sushi counter and the heat of the wok to a menu that changes with the market.</Copy>
        </div>
      </section>

      <section className="wrap panel glimpse">
        <div>
          <Heading text={`A glimpse into ${NAME}.`} />
          <Copy>A closer look at the room, the people and the plates.</Copy>
          <Sticker to="gallery" label="Gallery" />
        </div>
        <Gallery compact />
      </section>

      <Reviews />
    </>
  );
}

/* ---------- subpages ---------- */
function SubPage({ slug }: { slug: string }) {
  const [, heading, intro, image, theme] = PAGES[slug];
  const cta: [string, string] =
    slug === "404" ? ["", "Home"]
    : slug.startsWith("journal/") ? ["journal", "Journal"]
    : slug === "journal" ? ["#details", "Read stories"]
    : slug === "press-media" ? ["gallery", "Gallery"]
    : ["contact", "Reserve a table"];
  return (
    <>
      <section className={"cover " + theme} data-page={slug}>
        <div className="wrap">
          {slug === "location" ? (
            <h1 aria-label={heading} className="locationTitle">
              {[0, 1, 2].map((i) => (
                <span key={i} className="stripe" aria-hidden="true">
                  {Array.from({ length: 12 }, (_, j) => <span key={j}>{heading}</span>)}
                </span>
              ))}
            </h1>
          ) : (
            <Heading main text={heading} />
          )}
          {slug !== "contact" && (<><Copy>{intro}</Copy><Sticker to={cta[0]} label={cta[1]} /></>)}
          <Img id={image} eager />
        </div>
      </section>
      <div id="details">
        {slug === "journal" ? (
          <div className="wrap galleryGrid articles">
            {Object.entries(PAGES).filter(([s]) => s.startsWith("journal/")).map(([s, p], i) => (
              <a key={s} href={"?page=" + s}><Img id={"scene" + [3, 2, 1, 5][i]} /><h3>{p[0]}</h3></a>
            ))}
          </div>
        ) : slug === "gallery" ? (
          <div className="wrap"><Gallery /></div>
        ) : slug === "testimonial" ? (
          <Reviews />
        ) : slug === "menu" ? (
          <section className="wrap fullmenu"><Dishes /></section>
        ) : slug === "contact" ? (
          <Booking />
        ) : editorial[slug] ? (
          <article className="wrap panel cream editorial">
            <p>Demonstration content</p>
            {editorial[slug].map(([title, text], i) =>
              slug === "faq" ? (
                <details key={title}><summary>{title}</summary><p>{text}</p></details>
              ) : (
                <div key={title}>
                  <Img id={"scene" + ((i * 3 + Object.keys(editorial).indexOf(slug)) % 6)} />
                  <div><Heading text={title} /><p>{text}</p></div>
                </div>
              )
            )}
          </article>
        ) : null}
      </div>
    </>
  );
}

function ReservePanel() {
  return (
    <section className="wrap panel reserve">
      <Heading text="Your table is waiting." />
      <Img id="people2" alt="A diner presenting a plate of miso cod" className="move" />
      <div>
        <Copy>Join us for an evening of thoughtful cooking, seasonal flavors and genuine hospitality.</Copy>
        <Sticker to="contact" label="Reserve a table" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <a href="?page=" className="logo">{SHORT}</a>
          <a href="?page=contact" aria-label="Book a table"><Img id="spoon" /></a>
        </div>
        <div className="flex flex-col justify-between gap-12">
          <div className="grid grid-cols-2 gap-6">
            <nav>
              {["", "journal", "about-us", "menu", "contact"].map((s) => (
                <a key={s} href={"?page=" + s}><Roll label={PAGES[s][0]} /></a>
              ))}
            </nav>
            <div>
              {Object.entries(SOCIALS).map(([label, href]) => (
                <a key={label} href={href}><Roll label={label} /></a>
              ))}
              <small>© {new Date().getFullYear()} {NAME}</small>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              {["privacy", "terms", "cookies"].map((s) => (
                <a key={s} href={"?page=" + s}>{PAGES[s][0]}</a>
              ))}
            </div>
            <div>
              <a href="?page=location">Location</a>
              <a href={"mailto:" + EMAIL}>{EMAIL}</a>
              <small>Demonstration site</small>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- animations: exact timings/transforms from the original ---------- */
function useAnimations(slug: string | null) {
  useEffect(() => {
    // slug starts null (empty shell) then becomes the real page; the effect
    // must re-run then or entrance/reveal animations never attach.
    if (slug === null || reduced()) return;
    const EASE = "cubic-bezier(.2,.78,.15,1)";
    const cleanups: (() => void)[] = [];

    // reveal observer
    const SELECTOR =
      "h2,.cover h1:not(.locationTitle),.panel p,.cover p,.sticker,.dish,.values li,.quotes figure,.galleryGrid>*,.editorial img,.booking label,form img,footer a,.filters button,.chef img:not(.move)";
    // Images are preloaded/eager files now, so play reveals immediately on
    // intersect exactly like the original — waiting for load left products
    // visible, then jumping to the animation start (the pop Mousam saw).
    const io = new IntersectionObserver((entries) => {
      for (const { target: u, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        io.unobserve(u);
        (() => {
        const letters = u.querySelectorAll(".letter");
        const even = u.matches(":nth-child(even)");
        const dir = even ? 1 : -1;
        const anim = (el: Element, transform: string, delay = 0, duration = 880) =>
          el.animate(
            [{ opacity: 0, transform }, { opacity: 1, transform: "none" }],
            { duration, delay, easing: EASE, fill: "backwards" }
          );
        if (letters.length) letters.forEach((el, i) => anim(el, "translateY(108%) rotate(8deg) scale(.55)", i * 19, 740));
        else if (u.matches(".dish,figure")) {
          anim(u, `translateY(100px) rotate(${dir * 13}deg) scale(.82)`, even ? 100 : 0, 1080);
          const img = u.querySelector("img");
          if (img) anim(img, `scale(.6) rotate(${dir * -18}deg)`, 150, 1050);
        } else if (u.matches(".sticker")) {
          anim(u, "scale(.2) rotate(22deg)", 75, 680);
          u.querySelectorAll(".roll span").forEach((el, i) => anim(el, "translateY(135%)", 220 + i * 20, 470));
        } else if (u.matches(".values li")) {
          anim(u, "translateX(32%) scale(.85)");
          const img = u.querySelector("img");
          if (img) anim(img, "rotate(-85deg) scale(.2)", 170);
        } else if (u.matches(".galleryGrid>*,.editorial img")) {
          u.animate(
            [{ clipPath: "inset(100% 0 0 round 26px)" }, { clipPath: "inset(0 round 26px)" }],
            { duration: 970, easing: EASE, delay: even ? 100 : 0, fill: "backwards" }
          );
        } else if (u.matches("p")) {
          const words = u.querySelectorAll(".copyWord");
          if (words.length) words.forEach((el, i) => anim(el, "translateY(20px) rotate(5deg)", i * 24, 600));
          else anim(u, "translateY(26px)");
        } else if (u.matches("img,footer a:has(img)")) anim(u, "translateY(18%) rotate(-15deg) scale(.6)", 0, 1150);
        else anim(u, "translateY(30px)", even ? 70 : 0, 640);
        })();
      }
    }, { rootMargin: "0px 0px -4% 0px" });
    const observe = (root: Element) => {
      if (root.matches(SELECTOR)) io.observe(root);
      root.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
    };
    observe(document.body);
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => { if (n instanceof Element) observe(n); });
        r.removedNodes.forEach((n) => {
          if (n instanceof Element) { io.unobserve(n); n.querySelectorAll(SELECTOR).forEach((el) => io.unobserve(el)); }
        });
      }
    });
    const main = document.querySelector("main");
    if (main) mo.observe(main, { childList: true, subtree: true });
    cleanups.push(() => { io.disconnect(); mo.disconnect(); });

    // page wipe on internal navigation
    let wiping = false;
    const onClick = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey ||
          a.target || a.download || a.origin !== location.origin || a.hash || wiping) return;
      e.preventDefault();
      wiping = true;
      const wipe = document.createElement("div");
      wipe.className = "pageWipe";
      wipe.setAttribute("aria-hidden", "true");
      wipe.textContent = document.querySelector("header .logo")?.textContent || "";
      (document.querySelector("dialog[open]") || document.body).append(wipe);
      const anim = wipe.animate(
        [{ transform: "translateY(100%)" }, { transform: "translateY(0)" }],
        { duration: 410, easing: "cubic-bezier(.65,0,.2,1)", fill: "both" }
      );
      anim.onfinish = () => location.assign(a.href);
    };
    document.addEventListener("click", onClick);
    cleanups.push(() => document.removeEventListener("click", onClick));
    const onShow = () => { wiping = false; document.querySelectorAll(".pageWipe").forEach((el) => el.remove()); };
    addEventListener("pageshow", onShow);
    cleanups.push(() => removeEventListener("pageshow", onShow));

    // entrance animations
    document.querySelectorAll("header .wrap>*").forEach((el, i) =>
      el.animate(
        [{ opacity: 0, transform: "translateY(-45px)" }, { opacity: 1, transform: "none" }],
        { duration: 850, delay: i * 90, easing: "cubic-bezier(.22,.7,.1,1)", fill: "backwards" }
      )
    );
    const noodleArt = document.querySelector(".noodleArt");
    if (noodleArt) noodleArt.animate(
      [{ opacity: 0, transform: "scale(1.25)", transformOrigin: "50% 0%" }, { opacity: 1, transform: "none" }],
      { duration: 1250, easing: "cubic-bezier(.22,.7,.1,1)", fill: "backwards" }
    );
    const coverImg = document.querySelector(".cover img");
    if (coverImg) coverImg.animate(
      [{ opacity: 0, transform: "translateY(24%) scale(.72) rotate(9deg)" }, { opacity: 1, transform: "none" }],
      { duration: 1300, easing: "cubic-bezier(.22,.7,.1,1)", fill: "backwards" }
    );

    // scroll-scrubbed motion (stripes drift, panel clip, .move, wheel turn)
    const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
    const progress = (el: Element, startVh: number, endVh: number) => {
      const r = el.getBoundingClientRect();
      const start = innerHeight * startVh, end = innerHeight * endVh;
      return clamp01((start - r.top) / (start - end || 1));
    };
    const scrub = () => {
      const hero = document.querySelector(".hero");
      if (hero) {
        const p = clamp01(scrollY / Math.max(1, (hero as HTMLElement).offsetHeight));
        hero.querySelectorAll<HTMLElement>(".stripe").forEach((el, i) =>
          el.style.setProperty("--drift", (i ? 38 : -38) * p + "vw"));
      }
      document.querySelectorAll<HTMLElement>(".panel").forEach((el) => {
        const p = progress(el, 1, 0.55);
        el.style.clipPath = `inset(0% ${12 * (1 - p)}% 0% round ${48 - 22 * p}px)`;
      });
      document.querySelectorAll<HTMLElement>(".move").forEach((el, i) => {
        const p = progress(el, 1.05, 0.35);
        el.style.transform =
          `translateY(${24 * (1 - p)}%) rotate(${(i % 2 ? 10 : -9) * (1 - p)}deg) scale(${0.72 + 0.28 * p})`;
      });
      const wheel = document.querySelector<HTMLElement>(".wheel");
      const glimpse = document.querySelector(".glimpse");
      if (wheel && glimpse) {
        const r = glimpse.getBoundingClientRect();
        const p = clamp01((innerHeight - r.top) / (innerHeight + r.height));
        wheel.style.setProperty("--turn", -60 + 105 * p + "deg");
      }
    };
    let ticking = false;
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(() => { scrub(); ticking = false; }); }
    };
    scrub();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    cleanups.push(() => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); });

    // pause looping animations off-screen
    const pauseIo = new IntersectionObserver((entries) =>
      entries.forEach((en) => en.target.classList.toggle("paused", !en.isIntersecting)));
    document.querySelectorAll(".hero,.wheel,.locationTitle").forEach((el) => pauseIo.observe(el));
    cleanups.push(() => pauseIo.disconnect());

    return () => cleanups.forEach((fn) => fn());
  }, [slug]);
}

export default function Page() {
  const [slug, setSlug] = useState<string | null>(null);
  const [restore, setRestore] = useState(0);
  useEffect(() => {
    const sync = () => {
      const raw = decodeURI(new URLSearchParams(location.search).get("page") || "").replace(/^\/|\/$/g, "");
      const s = Object.hasOwn(PAGES, raw) ? raw : "404";
      document.title = PAGES[s][0] + " · " + NAME;
      setSlug(s);
    };
    sync();
    // Back/home must always land on the page in the URL, even when the
    // phone restores the page from bfcache instead of reloading it.
    const onShow = (e: PageTransitionEvent) => {
      document.querySelectorAll(".pageWipe").forEach((el) => el.remove());
      document.body.style.overflow = "";
      sync();
      if (e.persisted) setRestore((v) => v + 1); // replay product motion
    };
    addEventListener("popstate", sync);
    addEventListener("pageshow", onShow);
    return () => { removeEventListener("popstate", sync); removeEventListener("pageshow", onShow); };
  }, []);
  useAnimations(slug === null ? null : slug + "#" + restore);
  if (slug === null) return <main className="min-h-screen" />;
  return (
    <>
      <Header light={PAGES[slug][4] === "cream"} />
      <main>
        {slug === "" ? <Home /> : <SubPage slug={slug} />}
        {slug !== "404" && <ReservePanel />}
      </main>
      <Footer />
    </>
  );
}
