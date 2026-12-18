import RouteMap from "./Map";
import { useEffect, useLayoutEffect, useState, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowDownIcon,
  ArrowRightUpIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  HamburgerMenuIcon,
  CupHotIcon,
  ChefHatIcon,
  SunIcon,
  MapPointIcon,
  ClockCircleIcon,
  LetterIcon,
} from "@solar-icons/react/linear";
import { StarIcon } from "@solar-icons/react/bold";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

const links = [
  ["about", "О кофейне"],
  ["menu", "Меню"],
  ["reviews", "Отзывы"],
  ["contacts", "Контакты"],
];
const photos = [
  ["iced", "Два айс-латте на фоне летнего неба"],
  ["table", "Кофе и миндальный круассан"],
  ["room", "Солнечный зал кофейни на Покровке"],
];
const facts = [
  [
    CupHotIcon,
    "Свежая обжарка",
    "Каждую неделю получаем зерно от московских обжарщиков.",
  ],
  [
    ChefHatIcon,
    "Своя выпечка",
    "Замешиваем тесто с вечера, чтобы к открытию испечь первые круассаны.",
  ],
  [
    SunIcon,
    "Завтраки весь день",
    "Готовим сырники и скрэмбл с восьми утра до самого закрытия.",
  ],
];
const products = [
  [
    "Флэт уайт",
    "Двойной эспрессо и тонкий слой молочной пены. Во вкусе — шоколад и жареный фундук.",
    "200 мл",
    290,
  ],
  [
    "Апельсиновый бамбл",
    "Свежевыжатый апельсиновый сок, лёд, эспрессо и немного карамели.",
    "350 мл",
    390,
  ],
  [
    "Фисташковый раф",
    "Взбиваем эспрессо со сливками и фисташковой пастой. Сверху — ореховая крошка.",
    "300 мл",
    420,
  ],
  [
    "Миндальный круассан",
    "Слоёное тесто на сливочном масле, миндальный крем и хрустящие лепестки.",
    "110 г",
    320,
  ],
];
const reviews = [
  [
    "Аня",
    "14 июня",
    "Зашла за кофе с собой, а в итоге осталась на завтрак. У окна так солнечно, что уходить совсем не хотелось.",
  ],
  [
    "Михаил",
    "2 июня",
    "Беру здесь флэт уайт по дороге на работу. Бариста уже помнят, что мне на овсяном. Приятная мелочь.",
  ],
  [
    "Лиза",
    "26 мая",
    "За круассанами лучше приходить с утра, пока они ещё тёплые. В миндальном крема до самых кончиков!",
  ],
];
const email = "hello@polden.example";
const maps =
  "https://yandex.ru/maps/213/moscow/?text=" +
  encodeURIComponent("Москва, улица Покровка, 17");
function Logo({ onClick }) {
  return (
    <a
      className="logo"
      href="#top"
      aria-label="Полдень, в начало"
      onClick={onClick}
    >
      <img src="assets/sun.svg" width="40" height="40" alt="" />
      полдень
    </a>
  );
}
function Nav({ label, onClick }) {
  return (
    <nav aria-label={label}>
      {links.map(([id, text]) => (
        <a key={id} href={"#" + id} onClick={onClick}>
          {text}
        </a>
      ))}
    </nav>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useLayoutEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    // Reserve space only if the scrollbar already takes up layout width.
    const { overflow, scrollbarGutter } = root.style;
    if (window.innerWidth > root.clientWidth)
      root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;
      root.style.scrollbarGutter = scrollbarGutter;
    };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 900px)");
    const close = () => setOpen(false);
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        close();
        toggle.current.focus({ preventScroll: true });
      }
    };
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [open]);
  return (
    <header
      id="top"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Logo onClick={() => setOpen(false)} />
        <div className="hours">
          <i />
          Ежедневно 08:00 – 22:00
        </div>
        <Button
          ref={toggle}
          className="toggle"
          size="icon"
          variant="ghost"
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={open ? "Закрыть навигацию" : "Открыть навигацию"}
          onClick={() => setOpen((value) => !value)}
        >
          <HamburgerMenuIcon />
        </Button>
        <div
          className="menu-shade"
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
        <div id="navigation">
          <Nav label="Основная навигация" onClick={() => setOpen(false)} />
          <a href="#feedback" onClick={() => setOpen(false)}>
            Написать нам
          </a>
          <p>Ежедневно 08:00 – 22:00</p>
        </div>
      </div>
    </header>
  );
}
function Gallery() {
  const [ref, slider] = useEmblaCarousel({
    loop: true,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!slider) return;
    const update = () => setIndex(slider.selectedScrollSnap());
    slider.on("select", update);
    return () => {
      slider.off("select", update);
    };
  }, [slider]);
  return (
    <section
      className="gallery"
      aria-label="Фотографии кофейни"
      aria-roledescription="Карусель"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") slider?.scrollPrev();
        if (e.key === "ArrowRight") slider?.scrollNext();
      }}
    >
      <div ref={ref}>
        <div className="track">
          {photos.map(([id, alt], i) => (
            <img
              key={id}
              src={"assets/" + id + ".webp"}
              alt={alt}
              aria-hidden={i !== index}
              fetchPriority={i === 0 ? "high" : "low"}
              draggable="false"
            />
          ))}
        </div>
      </div>
      <div className="controls wrap">
        <div className="counter" aria-hidden="true">
          0{index + 1}
          <span>
            <i style={{ transform: "translateX(" + index * 100 + "%)" }} />
          </span>
          {String(photos.length).padStart(2, "0")}
        </div>
        <span className="sr-only" role="status" aria-atomic="true">
          {`Фото ${index + 1} из ${photos.length}. ${photos[index][1]}`}
        </span>
        <Button
          variant="secondary"
          size="icon"
          aria-label="Предыдущий кадр"
          onClick={() => slider?.scrollPrev()}
        >
          <ArrowLeftIcon />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          aria-label="Следующий кадр"
          onClick={() => slider?.scrollNext()}
        >
          <ArrowRightIcon />
        </Button>
      </div>
    </section>
  );
}
function Hero() {
  return (
    <>
      <section className="intro wrap">
        <div>
          <h1>
            ПОЛДЕНЬ
            <svg aria-hidden="true" viewBox="0 0 64 64">
              <path d="M7 36 11 3M23 41 46 12M31 55 61 46" />
            </svg>
          </h1>
          <p>
            Кофейня на Покровке в Москве.
            <br />
            Кофе, выпечка и завтраки весь день.
          </p>
        </div>
        <div className="actions">
          <Button asChild>
            <a href="#menu">
              Смотреть меню <ArrowDownIcon />
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href="#contacts">
              Как добраться <ArrowRightUpIcon />
            </a>
          </Button>
        </div>
      </section>
      <Gallery />
    </>
  );
}
function About() {
  return (
    <>
      <section className="wrap section" id="about">
        <h2>
          Хороший кофе.
          <br />
          Каждый день.
        </h2>
        <div className="grid">
          {facts.map(([Icon, title, desc]) => (
            <article key={title}>
              <Icon size={40} />
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>
      <div className="ribbon" aria-hidden="true">
        {Array.from({ length: 20 }, (_, i) => (
          <span key={i}>
            <img src="assets/sun.svg" width="24" height="24" alt="" />
            ПОЛДЕНЬ
          </span>
        ))}
      </div>
    </>
  );
}
function Menu() {
  return (
    <section className="wrap section" id="menu">
      <h2>Наши любимые</h2>
      {products.map(([title, desc, volume, price], i) => (
        <article key={title} className="product">
          <img
            src={"assets/item" + i + ".webp"}
            alt={title}
            width="621"
            height="621"
            loading="lazy"
          />
          <div>
            <h3>{title}</h3>
            <p>{desc}</p>
            <div className="price">
              {price} ₽ <span>{volume}</span>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
function Reviews() {
  return (
    <section className="wrap section" id="reviews">
      <h2>Что говорят гости</h2>
      <div className="grid">
        {reviews.map(([name, date, quote]) => (
          <article key={name}>
            <div className="rating">
              <span role="img" aria-label="Оценка 5 из 5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <StarIcon size={20} key={i} />
                ))}
              </span>
              Пример
            </div>
            <blockquote>{quote}</blockquote>
            <div className="author">
              <b>{name}</b>
              {date}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function Contacts() {
  return (
    <section className="wrap section split" id="contacts">
      <div>
        <h2>
          Заходите
          <br />
          на кофе
        </h2>
        <p>
          <MapPointIcon />
          Москва, ул. Покровка, 17
        </p>
        <p>
          <ClockCircleIcon />
          Ежедневно с 08:00 до 22:00
        </p>
        <p>
          От метро «Китай-город» идите прямо по Маросейке. Она перейдёт в
          Покровку. Продолжайте до дома 17.
        </p>
        <Button asChild>
          <a href={maps} target="_blank" rel="noopener noreferrer">
            Открыть в Яндекс Картах <ArrowRightUpIcon />
          </a>
        </Button>
      </div>
      <a href={maps} className="map" target="_blank" rel="noopener noreferrer">
        <RouteMap />
      </a>
    </section>
  );
}
function Feedback() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  // Keep the static HTML safe until React can intercept the submission.
  useEffect(() => setEnabled(true), []);
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body =
      data.get("message").trim() +
      "\n\n" +
      data.get("name").trim() +
      "\n" +
      data.get("email");
    setReady(true);
    window.location.href =
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent("Сообщение для кофейни Полдень") +
      "&body=" +
      encodeURIComponent(body);
  }
  return (
    <section className="wrap section split" id="feedback">
      <div>
        <h2>Напишите нам</h2>
        <p>Задайте вопрос или расскажите, как прошёл ваш визит.</p>
        <a className="email" href={"mailto:" + email}>
          <LetterIcon />
          {email}
        </a>
      </div>
      <form method="post" onSubmit={submit} onChange={() => setReady(false)}>
        <label>
          Имя
          <Input
            name="name"
            disabled={!enabled}
            autoComplete="name"
            required
            pattern=".*\S.*"
            maxLength={70}
            placeholder="Ваше имя"
          />
        </label>
        <label>
          Электронная почта
          <Input
            name="email"
            disabled={!enabled}
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            required
            maxLength={120}
          />
        </label>
        <label>
          Сообщение
          <Textarea
            name="message"
            disabled={!enabled}
            rows={4}
            maxLength={500}
            required
            placeholder="Ваш вопрос или отзыв"
            onChange={(e) =>
              e.target.setCustomValidity(
                e.target.value.trim() ? "" : "Введите сообщение",
              )
            }
          />
        </label>
        <p role="status">
          {!enabled
            ? "Если форма недоступна, нажмите на адрес почты в этом разделе. Адрес демонстрационный."
            : ready
              ? "Письмо подготовлено для почтового приложения. Для отправки замените демонстрационный адрес на действующий."
              : "Демо-форма откроет письмо в почтовом приложении. Адрес получателя условный."}
        </p>
        <Button type="submit" disabled={!enabled}>
          Подготовить письмо <ArrowRightUpIcon />
        </Button>
      </form>
    </section>
  );
}
function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footrow">
          <Logo />
          <Button asChild variant="secondary" size="icon">
            <a href="#top" aria-label="Наверх">
              <ArrowUpIcon />
            </a>
          </Button>
        </div>
        <Nav label="Навигация в подвале" />
        <div className="footrow">
          <span>Москва, Покровка, 17</span>
          <a href={"mailto:" + email}>{email}</a>
          <a href="#feedback">Обратная связь</a>
        </div>
        <small>
          © 2026 Полдень · Демонстрационный сайт. Адрес и контакты условные.
          <a className="credits" href="assets/credits.txt">
            Иконки Solar от 480 Design · CC BY 4.0
          </a>
        </small>
      </div>
    </footer>
  );
}
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
        <Reviews />
        <Contacts />
        <Feedback />
      </main>
      <Footer />
    </>
  );
}
