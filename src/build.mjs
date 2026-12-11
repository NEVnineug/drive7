// Static site generator: node src/build.mjs
// Writes ready-to-deploy HTML pages into the repository root.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { createHash } from "node:crypto";
import { ROOT, SITE_URL, S, CATEGORIES, THEORY, GALLERY_ALTS, layout, pic, variants, icon, socials, leadForm, esc } from "./lib.mjs";
import {
  sectionHead, quickForm, why, categories, road, roadList, durations, program, team, videoBlock, media, docsPay,
  faqHome, faqItems, FAQ, helpCard, cta, pageHero, breadcrumbLd,
} from "./sections.mjs";

// Cache-busting version from asset contents
const v = createHash("md5")
  .update(readFileSync(join(ROOT, "assets/css/main.css")))
  .update(readFileSync(join(ROOT, "assets/js/main.js")))
  .digest("hex").slice(0, 8);

const pages = [];
const add = (p) => pages.push({ v, ...p });
const crumbLd = (name, path) => breadcrumbLd([{ name: "Головна", url: SITE_URL }, { name, url: SITE_URL + path }]);

const orgLd = {
  "@context": "https://schema.org",
  "@type": "DrivingSchool",
  "@id": SITE_URL + "#school",
  name: S.name,
  alternateName: ["Драйв плюс 7", "Драйвплюс7", "Drive7"],
  url: SITE_URL,
  logo: SITE_URL + "assets/img/logo.png",
  image: SITE_URL + "assets/img/og-image.jpg",
  description: "Сучасна автошкола в Коломиї, яка готує водіїв категорій A1, A, B1, B.",
  telephone: S.phone,
  email: S.email,
  address: { "@type": "PostalAddress", addressLocality: S.city, addressCountry: "UA" },
  geo: { "@type": "GeoCoordinates", latitude: S.geo.lat, longitude: S.geo.lng },
  hasMap: S.mapLink,
  areaServed: S.city,
  sameAs: [S.instagram, S.facebook],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Навчання водінню",
    itemListElement: CATEGORIES.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: `Навчання на категорію ${c.id} — ${c.kind.toLowerCase()}` } })),
  },
};

// ===========================================================================
// HOME
// ===========================================================================
add({
  path: "",
  title: "Автошкола в Коломиї «Драйв + 7» — навчання водінню A1, A, B1, B",
  description: "Сучасна автошкола в Коломиї: категорії A1, A, B1, B, теорія онлайн та офлайн, практика з досвідченим інструктором, авто з АКПП або МКПП, оплата частинами. ☎ +38 (068) 90-61-114",
  jsonld: [orgLd],
  preload: `<link rel="preload" as="image" type="image/webp" href="assets/img/hero-1280.webp" imagesrcset="assets/img/hero-720.webp 720w, assets/img/hero-1080.webp 1080w, assets/img/hero-1280.webp 1280w" imagesizes="(min-width: 1024px) 48vw, 100vw" fetchpriority="high">`,
  body: (r) => `
<section class="hero" aria-labelledby="hero-title">
  <div class="container hero__grid">
    <div class="hero__content">
      <span class="eyebrow">Автошкола в Коломиї</span>
      <h1 class="hero__title" id="hero-title">Вчимо водити <span class="accent">впевнено</span> та безпечно</h1>
      <p class="lead hero__lead">Готуємо водіїв категорій A1, A, B1 і B — від першого заняття з теорії до практичного іспиту в сервісному центрі МВС. Досвідчені інструктори, невеликі групи, графік практики — індивідуально.</p>
      <div class="hero__actions">
        <button class="btn btn--lg" type="button" data-modal="lead">Записатися на навчання ${icon(r, "arrow-right", "icon--arrow")}</button>
        <a class="phone-link hero__phone" href="tel:${S.phone}">${icon(r, "phone")}<span>${S.phoneText}<small>Зателефонуйте — проконсультуємо</small></span></a>
      </div>
      <ul class="hero__facts">
        <li><b>≈ 6 міс.</b><span>повний курс разом з іспитами</span></li>
        <li><b>Частинами</b><span>можна оплачувати навчання</span></li>
        <li><b>АКПП / МКПП</b><span>навчальне авто на вибір</span></li>
      </ul>
    </div>
    <div class="hero__media">
      <div class="hero__frame">${pic(r, "hero", "Інструктор автошколи «Драйв + 7» і учениця за кермом червоного навчального автомобіля", { sizes: "(min-width: 1024px) 48vw, 100vw", eager: true, priority: true })}</div>
      <div class="hero__cats" aria-label="Категорії навчання"><span>A1</span><span>A</span><span>B1</span><span>B</span></div>
      <div class="hero__badge"><span class="sign" aria-hidden="true">У</span><div><strong>Підготовка до іспиту в ТСЦ МВС на 100%</strong><span>Свідоцтво державного зразка</span></div></div>
    </div>
  </div>
</section>
${quickForm(r)}
${why(r)}
${categories(r)}
${road(r)}
${program(r)}
${team(r)}
${media(r)}
${docsPay(r)}
${faqHome(r)}
${cta(r, { source: "home-cta" })}`,
});

// ===========================================================================
// НАВЧАННЯ
// ===========================================================================
add({
  path: "navchannya/",
  title: "Навчання на категорії A1, A, B1, B — етапи, програма, документи | Драйв + 7",
  description: "Як проходить навчання в автошколі «Драйв + 7» у Коломиї: категорії A1, A, B1, B, вікові обмеження, 7 етапів, теоретичний курс, практика з інструктором, документи для вступу, оплата частинами.",
  jsonld: [crumbLd("Навчання", "navchannya/"), orgLd],
  body: (r) => `
${pageHero(r, {
  crumbs: [{ label: "Навчання" }],
  eyebrow: "Навчання",
  title: "Категорії, програма та етапи навчання",
  lead: "Повний курс «Підготовка та перепідготовка водіїв транспортних засобів» категорій A1, A, B1 і B: що вивчаєте, скільки це триває і що потрібно для вступу.",
  aside: `<nav class="anchors mt-m" aria-label="Розділи сторінки"><a href="#kategorii">Категорії</a><a href="#vik">Вік</a><a href="#etapy">Етапи</a><a href="#teoriya">Теорія</a><a href="#praktyka">Практика</a><a href="#dokumenty">Документи</a><a href="#oplata">Оплата</a></nav>`,
  media: pic(r, "autodrome-wide", "Навчальний майданчик автошколи: автомобіль, квадроцикл і мотоцикл", { sizes: "100vw", eager: true }),
})}
<section class="section section--paper" id="kategorii" aria-labelledby="cat-title">
  <div class="container">
    ${sectionHead({ eyebrow: "Категорії", title: "Навчаємо на чотири категорії", lead: "Оберіть транспорт — ми підготуємо вас до впевненого водіння та іспиту.", split: true, id: "cat-title" })}
    <div class="cat-rows">
      ${CATEGORIES.map((c) => `
      <article class="cat-row" id="cat-${c.slug}" data-reveal>
        <div class="cat-row__letter" aria-hidden="true">${c.id}</div>
        <div>
          <h3>Категорія ${c.id} — ${c.kind.toLowerCase()}</h3>
          <p>${c.full}</p>
          <div class="cat-row__tags"><span class="tag tag--red">з ${c.age} років</span>${c.extra ? `<span class="tag">${icon(r, "gauge")}${c.extra}</span>` : ""}</div>
        </div>
        <div class="cat-row__aside">
          <div class="cat-row__img" style="width:100%">${pic(r, c.img, c.alt, { sizes: "260px" })}</div>
          <button class="btn btn--dark" type="button" data-modal="lead" data-category="${c.id}">Записатися на ${c.id} ${icon(r, "arrow-right", "icon--arrow")}</button>
        </div>
      </article>`).join("")}
    </div>
  </div>
</section>
<section class="section section--tight" id="vik" aria-labelledby="age-title">
  <div class="container info-split">
    <div class="info-split__body" data-reveal>
      <span class="eyebrow">Вікові обмеження</span>
      <h2 id="age-title">З якого віку можна навчатися</h2>
      <p class="lead">Для деяких категорій прав встановлені обмеження за віком. Посвідчення водія в Україні можуть отримати особи, що досягли:</p>
    </div>
    <div class="age" data-reveal style="--d:.08s">
      <div class="age__item age__item--red"><b>16<span>років</span></b><p>Категорії <strong>A1, A</strong> — мопеди, моторолери та мотоцикли</p></div>
      <div class="age__item"><b>18<span>років</span></b><p>Категорії <strong>B1, B</strong> — квадроцикли, трицикли та легкові автомобілі</p></div>
    </div>
  </div>
</section>
<section class="section section--paper" id="etapy" aria-labelledby="road-title">
  <div class="container road-wrap">
    <div class="road-aside" data-reveal>
      <span class="eyebrow">Етапи навчання</span>
      <h2 class="h2 mt-s" id="road-title">7 кроків до посвідчення водія</h2>
      <p class="lead">Загальна тривалість навчання разом зі складанням іспитів у сервісному центрі МВС — орієнтовно 6 місяців.</p>
      <div class="section--dark" style="background:none">${durations()}</div>
      <button class="btn btn--lg" type="button" data-modal="lead">Почати навчання ${icon(r, "arrow-right", "icon--arrow")}</button>
    </div>
    ${roadList(r)}
  </div>
</section>
<section class="section" id="teoriya" aria-labelledby="theory-title">
  <div class="container info-split">
    <div class="info-split__media" data-reveal>${pic(r, "theory-class", "Викладач пояснює дорожні знаки учням у навчальному класі", { sizes: "(min-width: 1024px) 46vw, 100vw" })}</div>
    <div class="info-split__body" data-reveal style="--d:.08s">
      <span class="eyebrow">Теорія · ≈ 1,5 місяця</span>
      <h2 id="theory-title">Теоретичний курс</h2>
      <p>Ми використовуємо новітні засоби проведення занять у спеціально обладнаних класах. Викладач грамотно й без поспіху доносить матеріал, приділяючи кожному достатньо уваги, і перетворює лекції на цікавий процес, що сприяє кращому засвоєнню матеріалу.</p>
      <div class="program__meta"><span class="tag">Онлайн та офлайн</span><span class="tag">Невеликі групи</span><span class="tag">Сталий графік</span></div>
      <ol class="numlist">${THEORY.map((t) => `<li>${t}</li>`).join("")}</ol>
    </div>
  </div>
</section>
<section class="section section--paper" id="praktyka" aria-labelledby="practice-title">
  <div class="container info-split info-split--reverse">
    <div class="info-split__media" data-reveal>${pic(r, "practice-instructor", "Інструктор поруч з ученицею під час практичного водіння", { sizes: "(min-width: 1024px) 46vw, 100vw" })}</div>
    <div class="info-split__body" data-reveal style="--d:.08s">
      <span class="eyebrow">Практика · ≈ 2 місяці</span>
      <h2 id="practice-title">Практичне водіння</h2>
      <p>Після теоретичних занять ви відпрацьовуєте всі знання на практиці. Для цього розроблені спеціальні маршрути. Досвідчений інструктор знаходить індивідуальний підхід до кожного і доступно пояснює всі ази водіння.</p>
      <ul class="checklist">
        <li>Атестований інструктор і навчальний транспортний засіб</li>
        <li>Легковий автомобіль з автоматичною або механічною коробкою передач, мотоцикл чи квадроцикл — обираєте ви</li>
        <li>Маневрування, швидкість руху, дистанція, проїзд складних перехресть і світлофорів</li>
        <li>Графік занять узгоджуєте індивідуально</li>
        <li>Внутрішній практичний іспит та свідоцтво державного зразка</li>
      </ul>
      <div class="note">${icon(r, "car")}<span><strong>Лише практика?</strong> Можна записатися на індивідуальне практичне заняття з інструктором. <button type="button" class="link-arrow" data-modal="lead" data-category="Практика">Записатися</button></span></div>
    </div>
  </div>
</section>
${docsPay(r)}
${cta(r, { title: "Оберіть категорію — решту ми підкажемо", source: "navchannya-cta" })}`,
});

// ===========================================================================
// ПРО ШКОЛУ
// ===========================================================================
add({
  path: "pro-shkolu/",
  title: "Про автошколу «Драйв + 7» у Коломиї — викладачі та інструктори",
  description: "Автошкола «Драйвплюс7» — сучасна автошкола в місті Коломия, яка готує водіїв категорій А1, А, В1, В та вчить впевненому і безпечному водінню. Викладачі, інструктори, підхід до навчання.",
  jsonld: [crumbLd("Про школу", "pro-shkolu/"), orgLd],
  body: (r) => `
${pageHero(r, {
  crumbs: [{ label: "Про школу" }],
  eyebrow: "Про школу",
  title: "Автошкола «Драйв + 7» у Коломиї",
  lead: "Сучасна автошкола, яка готує водіїв, що зможуть впевнено та безпечно керувати транспортним засобом.",
  actions: `<button class="btn btn--lg" type="button" data-modal="lead">Записатися на навчання ${icon(r, "arrow-right", "icon--arrow")}</button><a class="btn btn--ghost btn--lg" href="${r}navchannya/">Про навчання</a>`,
  media: pic(r, "team", "Команда інструкторів автошколи «Драйв + 7»", { sizes: "100vw", eager: true, style: "object-position:50% 35%" }),
})}
<section class="section section--tight">
  <div class="container">
    <p class="quote" data-reveal>«Драйв + 7» — це місце, де починається ваш <span class="accent">шлях до свободи на дорозі.</span></p>
    <div class="stats" data-reveal>
      <div><b>4 категорії</b><span>A1, A, B1, B — мопеди, мотоцикли, квадроцикли, легкові авто</span></div>
      <div><b>≈ 6 місяців</b><span>повний курс разом з іспитами в сервісному центрі МВС</span></div>
      <div><b>Онлайн + офлайн</b><span>теоретичні заняття в зручному форматі</span></div>
      <div><b>Частинами</b><span>можливість оплати навчання</span></div>
    </div>
  </div>
</section>
${why(r, { photo: false })}
<section class="section section--paper" id="vykladachi" aria-labelledby="teach-title">
  <div class="container teacher">
    <div class="teacher__photo" data-reveal>${pic(r, "teacher", "Викладач теоретичного курсу в навчальному класі автошколи", { sizes: "(min-width: 960px) 46vw, 100vw" })}</div>
    <div class="info-split__body" data-reveal style="--d:.08s">
      <span class="eyebrow">Викладачі</span>
      <h2 class="h2" id="teach-title">Теорія, яку цікаво слухати</h2>
      <p class="lead">Викладач усе грамотно й без поспіху доносить до учнів, приділяючи кожному достатньо уваги, та перетворює читання лекцій на цікавий процес.</p>
      <p>Заняття проходять у спеціально обладнаних класах із новітніми засобами навчання. Курс охоплює правила та безпеку дорожнього руху, першу медичну допомогу, етику водія, нормативні акти та будову автомобіля.</p>
      <p><a class="link-arrow" href="${r}navchannya/#teoriya">Програма теоретичного курсу ${icon(r, "arrow-right")}</a></p>
    </div>
  </div>
</section>
${team(r, { head: false, title: "Інструктори", link: false })}
<section class="section section--tight" style="padding-top:0">
  <div class="container">
    <div class="info-split">
      <div class="info-split__body" data-reveal>
        <span class="eyebrow">Практика</span>
        <h2 class="h2">Індивідуальний підхід до кожного</h2>
        <p class="lead">Під час практичних занять досвідчений інструктор знаходить підхід до кожного й доступно розповідає всі ази водіння: маневрування, швидкість руху, дистанція, проїзд складних перехресть і світлофорів.</p>
        <p>Навчальний процес завершується випускними іспитами та видачею свідоцтва про закінчення навчального закладу державного зразка.</p>
      </div>
      <div data-reveal style="--d:.08s">${videoBlock(r)}</div>
    </div>
  </div>
</section>
${cta(r, { source: "about-cta" })}`,
});

// ===========================================================================
// ГАЛЕРЕЯ
// ===========================================================================
const galleryMeta = readFileSync(join(ROOT, "assets/img/gallery.txt"), "utf8").trim().split("\n").map((l) => l.split(" "));
add({
  path: "gallery/",
  title: "Галерея — фото та відео автошколи «Драйв + 7», Коломия",
  description: "Фото та відео автошколи «Драйв + 7»: навчальні автомобілі, практичні заняття з інструкторами, класи для теорії та навчальний майданчик.",
  jsonld: [crumbLd("Галерея", "gallery/")],
  body: (r) => `
${pageHero(r, {
  crumbs: [{ label: "Галерея" }],
  eyebrow: "Галерея",
  title: "Фото та відео автошколи",
  lead: "Навчальні автомобілі, практичні заняття з інструкторами, класи для теорії та навчальний майданчик — усе, з чим ви познайомитеся під час навчання.",
})}
<section class="section" style="padding-top:0">
  <div class="container">
    <div data-reveal>${videoBlock(r)}</div>
    <h2 class="sr-only">Фотографії</h2>
    <div class="gallery mt-l" data-gallery>
      ${galleryMeta.map(([name], i) => { const vs = variants(name); return `<a href="${r}assets/img/${vs[vs.length - 1].file}" data-lightbox aria-label="Відкрити фото: ${esc(GALLERY_ALTS[i])}">${pic(r, name, GALLERY_ALTS[i], { sizes: "(min-width: 1000px) 30vw, (min-width: 640px) 46vw, 100vw" }).replace(/ src="[^"]+"/, ` src="${r}assets/img/${vs[0].file}"`)}<span class="gallery__zoom">${icon(r, "maximize-2")}</span></a>`; }).join("")}
    </div>
  </div>
</section>
<dialog class="lightbox" aria-label="Перегляд фото" data-lightbox-dialog>
  <span class="lightbox__count" data-lb-count></span>
  <div class="lightbox__stage"><img src="data:," alt="" data-lb-img></div>
  <button class="lightbox__btn lightbox__close" type="button" aria-label="Закрити" data-lb-close>${icon(r, "x")}</button>
  <button class="lightbox__btn lightbox__prev" type="button" aria-label="Попереднє фото" data-lb-prev>${icon(r, "chevron-left")}</button>
  <button class="lightbox__btn lightbox__next" type="button" aria-label="Наступне фото" data-lb-next>${icon(r, "chevron-right")}</button>
</dialog>
${cta(r, { title: "Хочете так само? Записуйтеся", source: "gallery-cta" })}`,
});

// ===========================================================================
// FAQ
// ===========================================================================
const faqGroups = [
  ["Навчання", ["duration", "theory", "instructor", "practice", "transmission"]],
  ["Вік і категорії", ["age", "categories"]],
  ["Документи, іспити та оплата", ["docs", "exams", "certificate", "installments", "price"]],
];
add({
  path: "faq/",
  title: "Часті запитання про навчання в автошколі — «Драйв + 7», Коломия",
  description: "Скільки триває навчання в автошколі, з якого віку можна отримати права, чи можна пройти лише практику, які документи потрібні та чи можна платити частинами.",
  jsonld: [
    crumbLd("FAQ", "faq/"),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqGroups.flatMap(([, ks]) => ks).map((k) => ({ "@type": "Question", name: FAQ[k].q, acceptedAnswer: { "@type": "Answer", text: FAQ[k].plain } })),
    },
  ],
  body: (r) => `
${pageHero(r, {
  crumbs: [{ label: "FAQ" }],
  eyebrow: "FAQ",
  title: "Часті запитання",
  lead: "Відповіді про терміни навчання, вік, категорії, документи, іспити та оплату. Не знайшли свого запитання — зателефонуйте, ми проконсультуємо.",
})}
<section class="section" style="padding-top:0">
  <div class="container faq-wrap">
    <div class="faq-aside" data-reveal>
      <nav class="anchors" aria-label="Теми">${faqGroups.map(([t], i) => `<a href="#faq-${i}">${t}</a>`).join("")}</nav>
      ${helpCard(r)}
    </div>
    <div data-reveal>
      ${faqGroups.map(([t, ks], i) => `<div class="faq-group" id="faq-${i}"><h2 class="faq-group__title">${t}</h2><div class="faq">${faqItems(ks, i === 0 ? 0 : -1)}</div></div>`).join("")}
    </div>
  </div>
</section>
${cta(r, { title: "Залишились запитання?", source: "faq-cta" })}`,
});

// ===========================================================================
// КОНТАКТИ
// ===========================================================================
add({
  path: "kontakti/",
  title: "Контакти автошколи «Драйв + 7» у Коломиї — телефон, Viber, карта",
  description: "Зв’яжіться з автошколою «Драйв + 7»: ☎ +38 (068) 90-61-114, Viber, WhatsApp, driveplus7@gmail.com, Instagram, Facebook. Карта проїзду — м. Коломия.",
  jsonld: [crumbLd("Контакти", "kontakti/"), orgLd],
  body: (r) => `
${pageHero(r, {
  crumbs: [{ label: "Контакти" }],
  eyebrow: "Контакти",
  title: "Зв’яжіться з нами",
  lead: "Потрібна консультація, залишились запитання чи вже готові записатися на навчання? Оберіть зручний спосіб зв’язку.",
})}
<section class="section" style="padding-top:0">
  <div class="container">
    <div class="contact-cards">
      <a class="contact-card" href="tel:${S.phone}" data-reveal><span class="icon-box">${icon(r, "phone")}</span><span><small>Телефонуйте</small><b>${S.phoneText}</b></span><span>Проконсультуємо щодо навчання та запису</span></a>
      <a class="contact-card" href="${S.viber}" data-reveal style="--d:.05s"><span class="icon-box">${icon(r, "viber")}</span><span><small>Viber</small><b>Написати у Viber</b></span><span>${S.phoneText}</span></a>
      <a class="contact-card" href="${S.whatsapp}" target="_blank" rel="noopener" data-reveal style="--d:.1s"><span class="icon-box">${icon(r, "whatsapp")}</span><span><small>WhatsApp</small><b>Написати у WhatsApp</b></span><span>${S.phoneText}</span></a>
      <a class="contact-card" href="mailto:${S.email}" data-reveal style="--d:.15s"><span class="icon-box">${icon(r, "mail")}</span><span><small>Email</small><b>${S.email}</b></span><span>Для запитань і документів</span></a>
    </div>
    <div class="row-between mt-m" data-reveal><p class="muted" style="font-weight:600">Слідкуйте за нами в соцмережах:</p>${socials(r, { messengers: false })}</div>
  </div>
</section>
<section class="section section--paper" id="karta" aria-labelledby="map-title">
  <div class="container">
    ${sectionHead({ eyebrow: "Як нас знайти", title: "Автошкола в Коломиї", lead: "Відкрийте карту, щоб прокласти маршрут, або залиште заявку — ми зателефонуємо й усе підкажемо.", split: true, id: "map-title" })}
    <div class="map-wrap">
      <div class="map" data-reveal>
        <a class="map__fallback" href="${S.mapLink}" target="_blank" rel="noopener">${icon(r, "map-pin")}<span>Відкрити на Google Maps</span></a>
        <iframe src="${S.mapEmbed}" title="Автошкола «Драйв + 7» на карті Google" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      </div>
      <div class="form-card" data-reveal style="--d:.08s;box-shadow:var(--shadow)">
        <h2 class="form-card__title">Залиште заявку</h2>
        <p class="form-card__sub">Ми зателефонуємо, відповімо на запитання та запишемо на навчання.</p>
        ${leadForm(r, { variant: "card", source: "contacts" })}
        <p class="mt-s"><a class="link-arrow" href="${S.mapLink}" target="_blank" rel="noopener">Прокласти маршрут у Google Maps ${icon(r, "navigation")}</a></p>
      </div>
    </div>
  </div>
</section>`,
});

// ===========================================================================
// НОВИНИ
// ===========================================================================
const ART = "zmini-do-porjadku-vidachi-posvidchennja-vodija/";
add({
  path: "novini/",
  title: "Новини — Автошкола «Драйв + 7»",
  description: "Новини автошколи «Драйв + 7» та зміни в правилах видачі посвідчень водія.",
  jsonld: [crumbLd("Новини", "novini/")],
  body: (r) => `
${pageHero(r, { crumbs: [{ label: "Новини" }], eyebrow: "Новини", title: "Новини", lead: "Зміни в правилах і порядку отримання посвідчення водія." })}
<section class="section" style="padding-top:0">
  <div class="container news-list">
    <a class="news-card" href="${r}${ART}" data-reveal>
      <div class="news-card__img">${pic(r, "news-2017", "Інфографіка: заплановані зміни у правилах дорожнього руху", { sizes: "(min-width: 700px) 33vw, 100vw" })}</div>
      <div class="news-card__body"><time datetime="2017-08-25">25.08.2017</time><h2>Зміни до Порядку видачі посвідчення водія</h2><span class="link-arrow">Читати ${icon(r, "arrow-right")}</span></div>
    </a>
  </div>
</section>
${cta(r, { source: "news-cta" })}`,
});

add({
  path: ART,
  active: "novini/",
  title: "Зміни до Порядку видачі посвідчення водія — Автошкола «Драйв + 7»",
  description: "Вперше водійське посвідчення видається на 2 роки, після чого замінюється на постійне на 30 років без складання іспитів, якщо особа не вчинила три або більше адмінправопорушень.",
  jsonld: [
    breadcrumbLd([{ name: "Головна", url: SITE_URL }, { name: "Новини", url: SITE_URL + "novini/" }, { name: "Зміни до Порядку видачі посвідчення водія", url: SITE_URL + ART }]),
    { "@context": "https://schema.org", "@type": "NewsArticle", headline: "Зміни до Порядку видачі посвідчення водія", datePublished: "2017-08-25", image: SITE_URL + "assets/img/news-2017-900.webp", publisher: { "@id": SITE_URL + "#school" } },
  ],
  body: (r) => `
${pageHero(r, {
  crumbs: [{ label: "Новини", href: "novini/" }, { label: "Зміни до Порядку видачі посвідчення водія" }],
  eyebrow: "25.08.2017",
  title: "Зміни до Порядку видачі посвідчення водія",
  lead: "Що змінилося в правилах видачі посвідчень водія та обмеженні швидкості в населених пунктах.",
})}
<section class="section" style="padding-top:0">
  <div class="container article">
    <div class="prose" data-reveal>
      <ul>
        <li>Вперше водійське посвідчення видається <strong>на 2 роки</strong>.</li>
        <li>Після закінчення цього строку здійснюється заміна посвідчення на постійне <strong>на строк 30 років без складання іспитів</strong>, якщо особа протягом вказаного дворічного строку не вчинила три або більше адмінправопорушень у сфері забезпечення безпеки дорожнього руху.</li>
        <li>В інших випадках особа повинна <strong>повторно скласти іспит</strong>.</li>
      </ul>
      <p>Одне з ключових нововведень — обмеження швидкості руху в населених пунктах із 1 січня 2018 року <strong>з 60 км/год до 50 км/год</strong>.</p>
      <div class="archive-note">${icon(r, "triangle-alert")}<span>Новина опублікована 25.08.2017. Актуальні вимоги уточнюйте в сервісному центрі МВС або телефонуйте нам — проконсультуємо.</span></div>
      <p><a class="link-arrow" href="${r}novini/">${icon(r, "chevron-left")} Усі новини</a></p>
    </div>
    <figure class="article__img" data-reveal style="--d:.08s">${pic(r, "news-2017", "Інфографіка «Заплановані зміни у правилах дорожнього руху»", { sizes: "(min-width: 1024px) 36vw, 100vw" })}</figure>
  </div>
</section>
${cta(r, { source: "article-cta" })}`,
});

// ===========================================================================
// Дякуємо (non-JS form fallback) and 404
// ===========================================================================
const simplePage = (r, { eyebrow, title, text, extra = "" }) => `
<section class="section">
  <div class="container" style="max-width:820px;text-align:center">
    <span class="eyebrow">${eyebrow}</span>
    <h1 class="h2 mt-s">${title}</h1>
    <p class="lead mt-s">${text}</p>
    <div class="page-hero__actions" style="justify-content:center">
      <a class="btn btn--lg" href="${r || "./"}">На головну ${icon(r, "arrow-right", "icon--arrow")}</a>
      <a class="btn btn--ghost btn--lg" href="tel:${S.phone}">${icon(r, "phone")}${S.phoneText}</a>
    </div>
    ${extra}
  </div>
</section>`;
add({
  path: "dyakuyemo/",
  noindex: true,
  title: "Дякуємо за заявку — Автошкола «Драйв + 7»",
  description: "Заявку отримано. Ми зателефонуємо вам.",
  body: (r) => simplePage(r, { eyebrow: "Заявку отримано", title: "Дякуємо! Ми вам зателефонуємо", text: "Відповімо на всі запитання та допоможемо записатися на навчання. Якщо зручніше — напишіть нам у месенджер.", extra: `<div class="mt-m" style="display:flex;justify-content:center">${socials(r)}</div>` }),
});
add({
  path: "404.html",
  file: "404.html",
  base: "",
  dynamicBase: true,
  noindex: true,
  title: "Сторінку не знайдено — Автошкола «Драйв + 7»",
  description: "Сторінку не знайдено.",
  body: (r) => simplePage(r, { eyebrow: "Помилка 404", title: "Схоже, ви з’їхали з маршруту", text: "Такої сторінки немає. Поверніться на головну або зателефонуйте — допоможемо." }),
});

// ===========================================================================
for (const p of pages) {
  // keep the brand name on one line
  const html = layout(p).replace(/Драйв \+ 7/g, "Драйв\u00a0+\u00a07");
  const out = p.file ? join(ROOT, p.file) : join(ROOT, p.path, "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log("✓", p.file || p.path || "/");
}

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sm = pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.path === "" ? "1.0" : "0.8"}</priority></url>`).join("\n");
writeFileSync(join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm}\n</urlset>\n`);
console.log("✓ sitemap.xml");
