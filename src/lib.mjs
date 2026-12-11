// Shared helpers, site config and layout partials for the static site generator.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

export const ROOT = new URL("..", import.meta.url).pathname;
export const SITE_URL = "https://drive7.com.ua/";

export const S = {
  name: "Автошкола «Драйв + 7»",
  short: "Драйв + 7",
  city: "Коломия",
  phone: "+380689061114",
  phoneText: "+38 (068) 90-61-114",
  email: "driveplus7@gmail.com",
  instagram: "https://www.instagram.com/drive.plus7/",
  facebook: "https://www.facebook.com/%D0%90%D0%B2%D1%82%D0%BE%D1%88%D0%BA%D0%BE%D0%BB%D0%B0-%D0%94%D1%80%D0%B0%D0%B9%D0%B2%D0%BF%D0%BB%D1%8E%D1%81-189161895268309/",
  viber: "viber://chat?number=%2B380689061114",
  whatsapp: "https://wa.me/380689061114",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d10568.35647690295!2d25.0436684!3d48.5315238!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x6686734f8262bc84!2z0JDQstGC0L7RiNC60L7Qu9CwICLQlNCg0JDQmdCSKzci!5e0!3m2!1suk!2sua!4v1648369712004!5m2!1suk!2sua",
  mapLink: "https://maps.google.com/?cid=7387719024074996868",
  geo: { lat: 48.5315238, lng: 25.0436684 },
};

export const NAV = [
  { href: "navchannya/", label: "Навчання" },
  { href: "pro-shkolu/", label: "Про школу" },
  { href: "gallery/", label: "Галерея" },
  { href: "faq/", label: "FAQ" },
  { href: "kontakti/", label: "Контакти" },
];

export const CATEGORIES = [
  {
    id: "A1", slug: "a1", kind: "Мопеди та моторолери", age: 16, img: "cat-a1",
    short: "Двоколісні та триколісні ТЗ з двигуном до 50 см³ або електродвигуном до 4 кВт.",
    full: "Мопеди, моторолери та інші двоколісні (триколісні) транспортні засоби, які мають двигун з робочим об’ємом до 50 куб. см або електродвигун потужністю до 4 кВт.",
    alt: "Червоний моторолер — категорія A1",
  },
  {
    id: "A", slug: "a", kind: "Мотоцикли", age: 16, img: "cat-a",
    short: "Мотоцикли, зокрема з боковим причепом, з двигуном від 50 см³ або електродвигуном від 4 кВт.",
    full: "Мотоцикли, у тому числі з боковим причепом, та інші двоколісні транспортні засоби, які мають двигун з робочим об’ємом 50 куб. см і більше або електродвигун потужністю 4 кВт і більше.",
    alt: "Мотоцикл — категорія A",
  },
  {
    id: "B1", slug: "b1", kind: "Квадро- і трицикли", age: 18, img: "cat-b1",
    short: "Квадроцикли, трицикли, мотоколяски та інші ТЗ дозволеною масою до 400 кг.",
    full: "Квадро- і трицикли, мотоколяски та інші триколісні (чотириколісні) транспортні засоби, дозволена максимальна маса яких не перевищує 400 кілограмів.",
    alt: "Червоний квадроцикл — категорія B1",
  },
  {
    id: "B", slug: "b", kind: "Легкові автомобілі", age: 18, img: "cat-b", extra: "АКПП або МКПП",
    short: "Легкові та легкі вантажні авто дозволеною масою до 3500 кг і до 8 пасажирських місць.",
    full: "Будь-які автомобілі, пасажирські та легкі вантажні, дозволена максимальна маса яких не перевищує 3500 кг, а кількість сидячих місць, крім сидіння водія, — до восьми.",
    alt: "Червоний навчальний автомобіль «Драйв + 7» — категорія B",
  },
];

export const INSTRUCTORS = [
  { slug: "vasyl", name: "Василь Михайлович" },
  { slug: "dmytro", name: "Дмитро Петрович" },
  { slug: "lyubomyr", name: "Любомир Юрійович" },
  { slug: "orest", name: "Орест Тарасович" },
  { slug: "roman", name: "Роман Васильович" },
];

export const THEORY = [
  "Правила дорожнього руху",
  "Безпека дорожнього руху та основи безпечного водіння",
  "Надання першої медичної допомоги",
  "Етика та культура поведінки водія",
  "Законодавчі та інші нормативні акти у сфері дорожнього руху",
  "Загальна будова та експлуатація автомобіля",
];

export const DOCS = [
  { t: "Паспорт громадянина України", s: "", i: "id-card" },
  { t: "Ідентифікаційний код", s: "індивідуальний податковий номер", i: "file-text" },
  { t: "Виписка про місце проживання", s: "якщо у вас паспорт у формі ID-картки", i: "map-pin" },
  { t: "Медична довідка", s: "про придатність до керування транспортним засобом", i: "heart-pulse" },
  { t: "Фотографія 3×4", s: "1 шт.", i: "user" },
];

export const STEPS = [
  { phase: "Теорія" },
  { t: "Підготовка документів", p: "Паспорт, ідентифікаційний код, медична довідка та фото 3×4 — повний перелік нижче." },
  { t: "Заняття в автошколі — теоретична підготовка", p: "≈ 1,5 місяця за сталим графіком: правила й знаки, будова автомобіля, етика водія, перша медична допомога." },
  { t: "Теоретичний іспит у сервісному центрі МВС", p: "Після успішного складання повертаєтеся на практичну частину навчання.", tag: "Результат дійсний 1 рік" },
  { phase: "Практика" },
  { t: "Заняття в автошколі — практична підготовка", p: "≈ 2 місяці (буває і довше — усе залежить від вас). Атестований інструктор, навчальний транспорт, графік — індивідуально." },
  { t: "Внутрішній практичний іспит в автошколі", p: "Перевіряємо, що всі навички відпрацьовані та ви готові до іспиту." },
  { t: "Видача свідоцтва про завершення навчання", p: "Навчальний процес завершується видачею свідоцтва державного зразка.", tag: "Державного зразка" },
  { t: "Практичний іспит у сервісному центрі МВС", p: "Заключний етап на шляху до посвідчення водія.", tag: "Фінальний етап", red: true },
];

export const GALLERY_ALTS = [
  "Інструктор і учениця в червоному навчальному автомобілі",
  "Учень за кермом синього навчального автомобіля «Драйв + 7»",
  "Учениця біля червоного навчального автомобіля з табличкою «Учбовий»",
  "Синій навчальний автомобіль на майданчику з шинами",
  "Учениця за кермом, поруч інструктор",
  "Навчальний автомобіль виконує вправу на підйомі",
  "Практичне заняття: руки учня на кермі, поруч інструктор",
  "Учениця тримає кермо червоного навчального автомобіля",
  "Навчальний автомобіль на міській вулиці",
  "Навчальний автомобіль між шинами на майданчику",
  "Інструктор встановлює знак аварійної зупинки біля автомобіля",
  "Табличка «У» на даху навчального автомобіля",
  "Брендований навчальний автомобіль «Драйв + 7»",
  "Учень за кермом червоного навчального автомобіля",
  "Навчальний автомобіль у міському русі",
  "Усміхнений учень за кермом синього навчального автомобіля",
  "Учениця за кермом під час заняття з інструктором",
  "Адміністраторка в офісі автошколи",
  "Учениця тримає кермо навчального автомобіля",
  "Синій навчальний автомобіль з увімкненими фарами",
  "Інструктор пояснює учениці під час практичного заняття",
  "Навчальний автомобіль на вправі на майданчику",
  "Учениця зосереджено керує автомобілем",
  "Навчальний автомобіль на бруківці",
  "Миття червоного навчального автомобіля",
  "Синій навчальний автомобіль на вулиці",
  "Догляд за навчальним автомобілем",
  "Рука учня на кермі",
  "Червоний навчальний автомобіль біля будівлі в центрі міста",
  "Червоний навчальний автомобіль на мийці",
  "Червоний навчальний автомобіль на бруківці",
  "Червоний навчальний автомобіль, вигляд спереду",
  "Навчальний автомобіль біля сучасної будівлі",
  "Табличка «Учбовий» на даху автомобіля",
  "Руки на кермі під час заняття",
  "Інструктор спілкується з учнем у навчальному автомобілі",
  "Викладач пояснює дорожні знаки в навчальному класі",
  "Навчальний майданчик із розміткою та автомобілем",
  "Заняття на квадроциклі на навчальному майданчику",
  "Інструктори та учні на навчальному майданчику",
  "Інструктор і учениця під час практичного водіння",
  "Випускниця з посвідченням водія біля сервісного центру МВС",
];

// ---------------------------------------------------------------------------
// Image helpers (reads real WebP dimensions to set width/height and avoid CLS)
// ---------------------------------------------------------------------------
const dimCache = new Map();
export function webpSize(file) {
  if (dimCache.has(file)) return dimCache.get(file);
  const b = readFileSync(file);
  let w, h;
  const chunk = b.toString("ascii", 12, 16);
  if (chunk === "VP8 ") { w = b.readUInt16LE(26) & 0x3fff; h = b.readUInt16LE(28) & 0x3fff; }
  else if (chunk === "VP8L") { const n = b.readUInt32LE(21); w = (n & 0x3fff) + 1; h = ((n >> 14) & 0x3fff) + 1; }
  else if (chunk === "VP8X") { w = 1 + b.readUIntLE(24, 3); h = 1 + b.readUIntLE(27, 3); }
  const r = { w, h };
  dimCache.set(file, r);
  return r;
}

export function variants(name) {
  const dir = join(ROOT, "assets/img");
  const out = [];
  for (const w of [480, 600, 640, 720, 800, 853, 900, 960, 1080, 1280]) {
    const f = join(dir, `${name}-${w}.webp`);
    if (existsSync(f)) out.push({ w, file: `${name}-${w}.webp`, ...webpSize(f) });
  }
  if (!out.length) {
    const f = join(dir, `${name}.webp`);
    if (!existsSync(f)) throw new Error(`Missing image ${name}`);
    out.push({ file: `${name}.webp`, ...webpSize(f), w: webpSize(f).w });
  }
  return out;
}

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function pic(r, name, alt, { sizes = "100vw", cls = "", eager = false, style = "", priority = false } = {}) {
  const v = variants(name);
  const big = v[v.length - 1];
  const srcset = v.length > 1 ? ` srcset="${v.map((x) => `${r}assets/img/${x.file} ${x.w}w`).join(", ")}" sizes="${sizes}"` : "";
  return `<img src="${r}assets/img/${big.file}"${srcset} width="${big.w}" height="${big.h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ""}${style ? ` style="${style}"` : ""} ${eager ? `loading="eager"${priority ? ' fetchpriority="high"' : ""}` : 'loading="lazy"'} decoding="async">`;
}

export const icon = (r, name, cls = "") => `<svg class="icon${cls ? " " + cls : ""}" aria-hidden="true"><use href="${r}assets/img/icons.svg#i-${name}"></use></svg>`;

// Tyre-tread graphic (brand motif from the logo's "7" and the brand video)
export const tread = (cls = "tread") => `<svg class="${cls}" viewBox="0 0 120 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="tp" width="120" height="40" patternUnits="userSpaceOnUse"><path d="M6 6 L54 26 L54 36 L6 16Z M114 6 L66 26 L66 36 L114 16Z" fill="currentColor"/></pattern></defs><rect width="120" height="400" fill="url(#tp)"/></svg>`;

// ---------------------------------------------------------------------------
// Partials
// ---------------------------------------------------------------------------
export function socials(r, { messengers = true } = {}) {
  const items = [
    ["instagram", S.instagram, "Instagram"],
    ["facebook", S.facebook, "Facebook"],
  ];
  if (messengers) items.push(["viber", S.viber, "Viber"], ["whatsapp", S.whatsapp, "WhatsApp"]);
  return `<div class="socials">${items
    .map(([i, href, label]) => `<a class="social" href="${href}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""} aria-label="${label}">${icon(r, i)}</a>`)
    .join("")}</div>`;
}

const catOptions = (placeholder = "Оберіть категорію") => {
  const opts = [
    ["", placeholder],
    ["A1", "A1 — мопеди, моторолери"],
    ["A", "A — мотоцикли"],
    ["B1", "B1 — квадро- і трицикли"],
    ["B", "B — легкові автомобілі"],
    ["Практика", "Лише практичні заняття"],
    ["Консультація", "Ще не визначився(-лась)"],
  ];
  return opts.map(([v, l]) => `<option value="${v}">${l}</option>`).join("");
};

let formSeq = 0;
/** Lead form. variant: quick | card | modal */
export function leadForm(r, { variant = "card", dark = false, source = "", submit = "Відправити заявку" } = {}) {
  const id = `f${++formSeq}`;
  const name = `<div class="field"><label class="${variant === "quick" ? "sr-only" : "field__label"}" for="${id}-name">Ваше ім’я</label><input class="input" id="${id}-name" name="name" type="text" autocomplete="name" placeholder="Ваше ім’я" required minlength="2" maxlength="60"><span class="field__error">Вкажіть, будь ласка, ім’я</span></div>`;
  const phone = `<div class="field"><label class="${variant === "quick" ? "sr-only" : "field__label"}" for="${id}-phone">Номер телефону</label><input class="input" id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+38 (0__) ___-__-__" required data-phone><span class="field__error">Вкажіть номер у форматі +38 (0XX) XXX-XX-XX</span></div>`;
  const select = `<div class="field"><label class="${variant === "quick" ? "sr-only" : "field__label"}" for="${id}-cat">Категорія</label><select class="input" id="${id}-cat" name="category">${catOptions(variant === "quick" ? "Категорія" : "Оберіть категорію")}</select></div>`;
  const chips = `<fieldset class="chips"><legend class="field__label">Що вас цікавить?</legend>${[
    ["A1", "A1"], ["A", "A"], ["B1", "B1"], ["B", "B"], ["Практика", "Лише практика"], ["Консультація", "Не знаю — порадьте"],
  ].map(([v, l]) => `<label class="chip"><input type="radio" name="category" value="${v}"><span>${l}</span></label>`).join("")}</fieldset>`;
  const hidden = `<input type="hidden" name="source" value="${esc(source)}"><input type="hidden" name="intent" value=""><div class="hp" aria-hidden="true"><label>Не заповнюйте це поле<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>`;
  const btn = `<button class="btn${variant === "quick" ? "" : " btn--block btn--lg"}" type="submit"><span>${submit}</span>${icon(r, "arrow-right", "icon--arrow")}${icon(r, "loader-circle", "spinner")}</button>`;
  const note = `<p class="form__note">Натискаючи кнопку, ви погоджуєтеся на обробку контактних даних для зв’язку з вами.</p>`;
  const status = `<div class="form-status" role="alert"></div>`;
  let body;
  if (variant === "quick") body = `<div class="form__row form__row--inline">${name}${phone}${select}${btn}</div>${status}`;
  else if (variant === "modal") body = `${name}${phone}${select}${status}${btn}${note}`;
  else body = `${name}${phone}${chips}${status}${btn}${note}`;
  return `<div class="form-wrap${dark ? " is-dark-success" : ""}"><form class="form${dark ? " form--dark" : ""}" action="${r}send.php" method="post" novalidate data-lead-form>${hidden}${body}</form><div class="form-success" role="status" aria-live="polite" tabindex="-1"><div class="form-success__icon">${icon(r, "check")}</div><h3>Дякуємо! Заявку отримано</h3><p>Ми зателефонуємо вам, щоб відповісти на всі запитання та записати на навчання.</p></div></div>`;
}

export function header(r, active) {
  const home = r || "./";
  const navLinks = NAV.map((n) => `<li><a class="nav__link" href="${r}${n.href}"${active === n.href ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("");
  return `<a class="skip-link" href="#main">Перейти до змісту</a>
<header class="header" data-header>
  <div class="container header__inner">
    <a class="logo" href="${home}" aria-label="Автошкола «Драйв + 7» — на головну"><img src="${r}assets/img/logo.webp" width="386" height="142" alt="Автошкола «Драйв плюс 7»"></a>
    <nav class="nav" aria-label="Головне меню"><ul class="nav__list">${navLinks}</ul></nav>
    <div class="header__actions">
      <a class="phone-link header__phone" href="tel:${S.phone}">${icon(r, "phone")}<span class="header__phone-text">${S.phoneText}</span></a>
      <button class="btn header__cta" type="button" data-modal="lead">Записатися</button>
      <a class="header__call" href="tel:${S.phone}" aria-label="Зателефонувати ${S.phoneText}">${icon(r, "phone")}</a>
      <button class="burger" type="button" aria-label="Відкрити меню" aria-expanded="false" aria-controls="drawer" data-burger>${icon(r, "menu")}</button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Меню" data-drawer>
  <div class="drawer__top">
    <a class="logo" href="${home}"><img src="${r}assets/img/logo-light.webp" width="386" height="142" alt="Автошкола «Драйв плюс 7»"></a>
    <button class="drawer__close" type="button" aria-label="Закрити меню" data-drawer-close>${icon(r, "x")}</button>
  </div>
  <nav class="drawer__nav" aria-label="Мобільне меню"><ul>
    <li><a href="${home}"${active === "" ? ' aria-current="page"' : ""}>Головна ${icon(r, "arrow-right")}</a></li>
    ${NAV.map((n) => `<li><a href="${r}${n.href}"${active === n.href ? ' aria-current="page"' : ""}>${n.label} ${icon(r, "arrow-right")}</a></li>`).join("")}
  </ul></nav>
  <div class="drawer__bottom">
    <a class="phone-link drawer__phone" href="tel:${S.phone}">${icon(r, "phone")}${S.phoneText}</a>
    <button class="btn btn--lg btn--block" type="button" data-modal="lead">Записатися на навчання ${icon(r, "arrow-right", "icon--arrow")}</button>
    ${socials(r)}
  </div>
</div>`;
}

export function footer(r) {
  const home = r || "./";
  return `<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div>
        <a class="logo" href="${home}" aria-label="На головну"><img src="${r}assets/img/logo-light.webp" width="386" height="142" alt="Автошкола «Драйв плюс 7»" loading="lazy"></a>
        <p class="footer__about">Сучасна автошкола в Коломиї. Готуємо водіїв категорій A1, A, B1 і B, які впевнено та безпечно керують транспортним засобом.</p>
      </div>
      <div>
        <h2>Навчання</h2>
        <ul class="footer__links">
          <li><a href="${r}navchannya/#kategorii">Категорії</a></li>
          <li><a href="${r}navchannya/#etapy">Етапи навчання</a></li>
          <li><a href="${r}navchannya/#dokumenty">Документи для вступу</a></li>
          <li><a href="${r}navchannya/#oplata">Оплата частинами</a></li>
        </ul>
      </div>
      <div>
        <h2>Школа</h2>
        <ul class="footer__links">
          <li><a href="${r}pro-shkolu/">Про школу</a></li>
          <li><a href="${r}gallery/">Галерея</a></li>
          <li><a href="${r}faq/">Часті запитання</a></li>
          <li><a href="${r}novini/">Новини</a></li>
          <li><a href="${r}kontakti/">Контакти</a></li>
        </ul>
      </div>
      <div>
        <h2>Зв’язатися</h2>
        <a class="footer__phone" href="tel:${S.phone}">${S.phoneText}</a>
        <a class="footer__mail" href="mailto:${S.email}">${S.email}</a>
        <p class="mt-s" style="font-size:.9rem">м. ${S.city}</p>
        ${socials(r)}
      </div>
    </div>
    <div class="footer__bottom">
      <p>© <span data-year>2026</span> ${S.name}. Усі права захищені.</p>
      <p><a href="#top" data-to-top>Нагору</a></p>
    </div>
  </div>
</footer>
<div class="mbar" data-mbar>
  <a class="mbar__call" href="tel:${S.phone}">${icon(r, "phone")}Дзвінок</a>
  <a class="mbar__viber" href="${S.viber}">${icon(r, "viber")}Viber</a>
  <button class="mbar__cta" type="button" data-modal="lead">Записатися</button>
</div>
<dialog class="modal" id="lead-modal" aria-labelledby="lead-modal-title">
  <div class="modal__head">
    <h2 class="modal__title" id="lead-modal-title" data-modal-title>Записатися на навчання</h2>
    <p class="modal__sub" data-modal-sub>Залиште контакти — ми зателефонуємо, розповімо про вартість і графік та відповімо на запитання.</p>
    <button class="modal__close" type="button" aria-label="Закрити" data-modal-close>${icon(r, "x")}</button>
  </div>
  <div class="modal__body">
    ${leadForm(r, { variant: "modal", source: "modal" })}
    <div class="modal__alt"><span>Або напишіть нам:</span>${socials(r)}</div>
  </div>
</dialog>`;
}

export function layout(page) {
  const { path, title, description, body, active = path, jsonld = [], image = "og-image.jpg", noindex = false } = page;
  const depth = path.split("/").filter(Boolean).length;
  const r = page.base ?? "../".repeat(depth);
  const url = SITE_URL + path;
  const ld = jsonld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n");
  return `<!doctype html>
<html lang="uk">
<head>
<meta charset="utf-8">
${page.dynamicBase ? `<script>document.write('<base href="' + (location.pathname.indexOf('/drive7/') === 0 ? '/drive7/' : '/') + '">')</script>` : ""}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#151514">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="${S.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE_URL}assets/img/${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}assets/img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="${r}assets/img/favicon-192.png" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="${r}assets/img/apple-touch-icon.png">
<link rel="manifest" href="${r}site.webmanifest">
<link rel="preload" href="${r}assets/fonts/montserrat-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
${page.preload || ""}
<link rel="stylesheet" href="${r}assets/css/main.css?v=${page.v}">
<script>document.documentElement.classList.add('js')</script>
${ld}
</head>
<body id="top">
${header(r, active)}
<main id="main">
${body(r)}
</main>
${footer(r)}
<script src="${r}assets/js/main.js?v=${page.v}" defer></script>
</body>
</html>
`;
}
