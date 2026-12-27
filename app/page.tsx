"use client";

import { useMemo, useState } from "react";
import { categories, menu } from "../lib/menu";
import { images } from "../lib/images";

const values = [
  ["Seasonal ingredients", "Our menu follows the catch and the harvest."],
  ["Japanese craft", "Rice seasoned by hand, broth simmered slowly."],
  ["Warm hospitality", "A familiar welcome, even on your first visit."],
  ["Modern flavors", "Japanese flavor, modern soul."],
];

const reviews = [
  "The cod fell apart at the touch of my chopsticks. We ordered a second plate before the first was gone.",
  "I could have stayed at the counter all evening watching the chefs shape each piece of sushi.",
  "The warm bowl of truffle ramen was exactly what I wanted after a long day in the rain.",
  "Our host remembered how we liked our tea. Such a small detail and it made our night.",
];

export default function Home() {
  const [category, setCategory] = useState(0);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const items = useMemo(
    () => menu.filter((item) => category === 0 || item.category === category),
    [category]
  );

  function reserve(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const date = String(data.get("date") || "");
    const guests = String(data.get("guests") || "");
    if (!name || !date || !guests) {
      setError("Please add your name, a date and your party size.");
      setSent(false);
      return;
    }
    setError("");
    setSent(true);
  }

  return (
    <main>
      <header className="topbar">
        <a className="logo" href="#top">KŌREN</a>
        <nav aria-label="Main">
          <a href="#menu">Menu</a>
          <a href="#story">Story</a>
          <a href="#chefs">Chefs</a>
          <a href="#gallery">Gallery</a>
        </nav>
        <a className="pill" href="#reserve">Reserve a table</a>
      </header>

      <section className="hero" id="top">
        <div className="heroCopy">
          <p className="kicker">Contemporary Japanese dining</p>
          <h1>A seat at our table</h1>
          <p className="lede">
            From the first cut of sashimi to the last drop of broth. Discover a
            collection of Japanese dishes shaped by the seasons and a love of
            bold flavors.
          </p>
          <div className="actions">
            <a className="pill red" href="#menu">Explore our menu</a>
            <a className="pill outline" href="#story">Discover our story</a>
          </div>
          <p className="demoNote">Demonstration site. Sample prices are for demonstration only.</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="heroImg" src={images.hero} alt="Sushi presented on a wooden platter" />
      </section>

      <section className="panel cream" id="story">
        <h2>A restaurant built around the table.</h2>
        <p className="lede">
          Our kitchen brings Japanese techniques to the ingredients arriving at
          the market each morning.
        </p>
        <div className="values">
          {values.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel green" id="menu">
        <p className="kicker light">Menu</p>
        <h2>Japanese flavor, modern soul.</h2>
        <div className="filters" role="tablist" aria-label="Menu categories">
          {categories.map((label, index) => (
            <button
              key={label}
              role="tab"
              aria-selected={category === index}
              className={category === index ? "chip active" : "chip"}
              onClick={() => setCategory(index)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="menuGrid">
          {items.map((item) => (
            <article className="card" key={item.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={images[item.image]} alt={item.name} loading="lazy" />
              <div className="cardBody">
                <h3>{item.name}</h3>
                <p>{categories[item.category]}</p>
                <strong>${item.price}</strong>
              </div>
            </article>
          ))}
        </div>
        {items.length === 0 && <p>No dishes in this category yet.</p>}
      </section>

      <section className="panel chef" id="chefs">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images.people1} alt="Chef at the open kitchen" loading="lazy" />
        <div>
          <p className="kicker">Our Chefs</p>
          <h2>The people behind every plate.</h2>
          <p className="lede">
            Our cooks bring the patience of the sushi counter and the heat of
            the wok to a menu that changes with the market.
          </p>
          <p>
            Sit close enough to see the knife work, hear the rice crackle and
            ask what came in this morning.
          </p>
        </div>
      </section>

      <section className="panel cream" id="gallery">
        <h2>Take a look around</h2>
        <div className="gallery">
          {[
            ["scene0", "Lanterns above the dining room"],
            ["scene1", "Nigiri at the counter"],
            ["scene2", "Timber entrance"],
            ["noodles", "Making noodles by hand"],
          ].map(([key, alt]) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={key} src={images[key]} alt={alt} loading="lazy" />
          ))}
        </div>
        <div className="reviews">
          {reviews.map((quote) => (
            <blockquote key={quote}>{quote}</blockquote>
          ))}
        </div>
      </section>

      <section className="panel reserve" id="reserve">
        <p className="kicker">Reservations</p>
        <h2>Reserve your Kōren experience.</h2>
        <p>Choose a date and tell us about your party.</p>
        <form onSubmit={reserve} noValidate>
          <label>
            Your name
            <input name="name" type="text" placeholder="Enter your name" autoComplete="name" />
          </label>
          <label>
            Date
            <input name="date" type="date" />
          </label>
          <label>
            Guests
            <select name="guests" defaultValue="">
              <option value="" disabled>Party size</option>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </label>
          <label>
            Special requests
            <textarea name="requests" rows={3} placeholder="Dietary needs, occasion, seating" />
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          {sent && (
            <p className="success" role="status">
              Test reservation received. Demo only — no information was sent and
              no table was reserved.
            </p>
          )}
          <button className="pill red" type="submit">Confirm your booking</button>
          <p className="demoNote">
            Demo only. No information will be sent or table reserved. The demo
            validates your details locally.
          </p>
        </form>
      </section>

      <footer>
        <span className="logo">KŌREN</span>
        <p>
          This concept site illustrates a dining experience. Sample prices,
          events and seating times are for demonstration only.
        </p>
        <p>Opening hours are pending. The restaurant address will appear here when a location is confirmed.</p>
      </footer>
    </main>
  );
}
