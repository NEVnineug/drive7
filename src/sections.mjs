// Reusable page sections.
import { S, CATEGORIES, INSTRUCTORS, THEORY, DOCS, STEPS, pic, icon, tread, socials, leadForm, esc } from "./lib.mjs";

export const sectionHead = ({ eyebrow, title, lead = "", split = false, center = false, tag = "h2", id = "" }) => `
<div class="section-head${split ? " section-head--split" : ""}${center ? " section-head--center" : ""}" data-reveal>
  <div class="stack-s"><span class="eyebrow">${eyebrow}</span><${tag} class="h2"${id ? ` id="${id}"` : ""}>${title}</${tag}></div>
  ${lead ? `<p class="lead">${lead}</p>` : ""}
</div>`;

export const quickForm = (r) => `
<section class="quick" aria-labelledby="quick-title">
  <div class="container">
    <div class="quick__panel" data-reveal>
      ${tread()}
      <div>
        <h2 class="quick__title" id="quick-title">Залиште заявку — ми зателефонуємо</h2>
        <p class="quick__text">Розповімо про вартість і графік, допоможемо обрати категорію.</p>
      </div>
      ${leadForm(r, { variant: "quick", dark: true, source: "hero-strip", submit: "Отримати консультацію" })}
    </div>
  </div>
</section>`;

export const WHY = [
  ["Досвід", "Усі наші фахівці мають великий практичний досвід водіння, а інструктор знаходить індивідуальний підхід до кожного учня."],
  ["Гарантія", "Якісне навчання гарантує високий відсоток складання іспитів на отримання посвідчення водія."],
  ["Якість", "Якість навчання досягається завдяки залученню найкращих фахівців і сучасним методам навчання."],
  ["Доступна ціна", "У нас завжди доступна ціна за якісне навчання — і можливість оплачувати його частинами."],
  ["Невеликі групи", "Максимум уваги до кожного: викладач пояснює без поспіху й перетворює лекції на цікавий процес."],
  ["Теорія онлайн та офлайн", "Заняття в спеціально обладнаних класах із новітніми засобами навчання та підтримка на кожному етапі."],
];

export const why = (r, { photo = true } = {}) => `
<section class="section" id="perevahy" aria-labelledby="why-title">
  <div class="container why">
    <div class="why__aside" data-reveal>
      <span class="eyebrow">Чому «Драйв + 7»</span>
      <h2 class="h2 mt-s" id="why-title">Сучасна автошкола, після якої за кермом спокійно</h2>
      <p class="lead">Якщо ваша мета — навчитися керувати надійно, без ризику для себе та інших учасників дорожнього руху, наша школа саме для вас.</p>
      ${photo ? `<div class="why__photo">${pic(r, "practice-instructor", "Інструктор автошколи поруч з ученицею під час практичного заняття", { sizes: "(min-width: 1024px) 40vw, 100vw" })}</div>` : ""}
    </div>
    <ul class="why__list">
      ${WHY.map(([t, p], i) => `<li class="why__item" data-reveal style="--d:${(i % 2) * 0.08}s"><span class="why__num">0${i + 1}</span><h3>${t}</h3><p>${p}</p></li>`).join("")}
    </ul>
  </div>
</section>`;

export const categories = (r, { head = true } = {}) => `
<section class="section section--paper" id="kategorii" aria-labelledby="cats-title">
  <div class="container">
    ${head ? sectionHead({ eyebrow: "Категорії", title: "Оберіть, чим хочете керувати", lead: "Повний курс «Підготовка та перепідготовка водіїв транспортних засобів» для чотирьох категорій.", split: true, id: "cats-title" }) : ""}
    <div class="cats">
      ${CATEGORIES.map((c, i) => `
      <article class="cat" data-reveal style="--d:${i * 0.07}s">
        <div class="cat__visual"><span class="cat__letter" aria-hidden="true">${c.id}</span>${pic(r, c.img, c.alt, { sizes: "(min-width: 1100px) 22vw, (min-width: 641px) 45vw, 80vw" })}</div>
        <div class="cat__body">
          <div class="cat__top"><h3 class="cat__name">${c.id}</h3><span class="tag tag--red">з ${c.age} років</span></div>
          <p class="cat__kind">${c.kind}</p>
          <p class="cat__desc">${c.short}</p>
          ${c.extra ? `<div class="cat__tags"><span class="tag">${icon(r, "gauge")}${c.extra}</span></div>` : ""}
          <div class="cat__cta"><button type="button" class="link-arrow" data-modal="lead" data-category="${c.id}" style="position:static">Записатися на ${c.id} ${icon(r, "arrow-right")}</button></div>
        </div>
      </article>`).join("")}
    </div>
    <div class="practice-banner" data-reveal>
      <div class="practice-banner__icon">${icon(r, "car")}</div>
      <div><h3>Потрібні лише практичні заняття?</h3><p>Можна записатися на індивідуальне практичне заняття з інструктором.</p></div>
      <button class="btn btn--white" type="button" data-modal="lead" data-category="Практика">Записатися на практику ${icon(r, "arrow-right", "icon--arrow")}</button>
    </div>
  </div>
</section>`;

export const durations = () => `
<dl class="durations">
  <div><dt>Теоретична підготовка</dt><dd>≈ 1,5 місяця<small>за сталим графіком</small></dd></div>
  <div><dt>Практична підготовка</dt><dd>≈ 2 місяці<small>графік — індивідуально</small></dd></div>
  <div class="is-total"><dt>Загалом разом з іспитами в сервісному центрі МВС</dt><dd>≈ 6 місяців</dd></div>
</dl>`;

export const roadList = (r) => {
  let n = 0;
  return `<ol class="road" data-road><span class="road__progress" aria-hidden="true"></span>${STEPS.map((s) => {
    if (s.phase) return `<li class="road__phase" aria-hidden="true">${s.phase}</li>`;
    n++;
    return `<li class="road__step" data-reveal><span class="road__marker">${n}</span><h3>${s.t}</h3><p>${s.p}</p>${s.tag ? `<span class="tag${s.red ? " tag--red" : ""}">${s.tag}</span>` : ""}</li>`;
  }).join("")}</ol>`;
};

export const road = (r, { dark = true } = {}) => `
<section class="section${dark ? " section--dark" : ""}" id="etapy" aria-labelledby="road-title">
  <div class="container road-wrap">
    <div class="road-aside" data-reveal>
      <span class="eyebrow">Етапи навчання</span>
      <h2 class="h2 mt-s" id="road-title">Від заявки до посвідчення — 7 кроків</h2>
      <p class="lead">Супроводжуємо на кожному етапі: від підготовки документів до практичного іспиту в сервісному центрі МВС.</p>
      ${durations()}
      <button class="btn btn--lg" type="button" data-modal="lead">Почати навчання ${icon(r, "arrow-right", "icon--arrow")}</button>
    </div>
    ${roadList(r)}
  </div>
</section>`;

export const program = (r, { more = true } = {}) => `
<section class="section" id="programa" aria-labelledby="program-title">
  <div class="container">
    ${sectionHead({ eyebrow: "Програма", title: "Що входить у навчання", lead: "Спочатку теорія в класі, потім — практика з інструктором на спеціально розроблених маршрутах.", split: true, id: "program-title" })}
    <div class="program">
      <article class="program__card" data-reveal>
        <div class="program__media">${pic(r, "theory-class", "Викладач пояснює дорожні знаки в навчальному класі", { sizes: "(min-width: 960px) 46vw, 100vw" })}<span class="program__label">${icon(r, "book-open")}Теорія</span></div>
        <div class="program__body">
          <h3>Теоретичний курс</h3>
          <div class="program__meta"><span class="tag">${icon(r, "clock")}≈ 1,5 місяця</span><span class="tag">Онлайн та офлайн</span><span class="tag">Невеликі групи</span></div>
          <ul class="checklist">${THEORY.map((t) => `<li>${t}</li>`).join("")}</ul>
        </div>
      </article>
      <article class="program__card" data-reveal style="--d:.08s">
        <div class="program__media">${pic(r, "practice-wheel", "Учениця за кермом червоного навчального автомобіля", { sizes: "(min-width: 960px) 46vw, 100vw" })}<span class="program__label">${icon(r, "car")}Практика</span></div>
        <div class="program__body">
          <h3>Практичне водіння</h3>
          <div class="program__meta"><span class="tag">${icon(r, "clock")}≈ 2 місяці</span><span class="tag">Індивідуальний графік</span><span class="tag">АКПП або МКПП</span></div>
          <ul class="checklist">
            <li>Атестований інструктор та навчальний транспортний засіб</li>
            <li>Спеціально розроблені маршрути для практичних занять</li>
            <li>Маневрування, швидкість руху, дистанція, проїзд складних перехресть і світлофорів</li>
            <li>Індивідуальний підхід до кожного учня</li>
            <li>Внутрішній іспит і свідоцтво державного зразка</li>
          </ul>
        </div>
      </article>
    </div>
    ${more ? `<p class="mt-m" data-reveal><a class="link-arrow" href="${r}navchannya/">Детальніше про навчання та категорії ${icon(r, "arrow-right")}</a></p>` : ""}
  </div>
</section>`;

export const team = (r, { head = true, title = "Досвідчені інструктори — гарантія вашого успіху", link = true, id = "instruktory" } = {}) => `
<section class="section${head ? " section--paper" : ""}" id="${id}" aria-labelledby="${id}-title">
  <div class="container">
    <div class="row-between" style="margin-bottom:clamp(32px,4vw,56px)" data-reveal>
      <div class="stack-s" style="max-width:720px"><span class="eyebrow">Команда</span><h2 class="h2" id="${id}-title">${title}</h2></div>
      <div class="slider-nav"><button type="button" aria-label="Попередній інструктор" data-slide="-1">${icon(r, "chevron-left")}</button><button type="button" aria-label="Наступний інструктор" data-slide="1">${icon(r, "chevron-right")}</button></div>
    </div>
    <ul class="team" data-slider>
      ${INSTRUCTORS.map((p, i) => `<li class="person" data-reveal style="--d:${i * 0.06}s"><div class="person__photo">${pic(r, `instructor-${p.slug}`, `Інструктор автошколи ${p.name}`, { sizes: "(min-width: 1100px) 19vw, (min-width: 561px) 34vw, 72vw" })}</div><p class="person__name">${p.name}</p><p class="person__role">Інструктор</p></li>`).join("")}
    </ul>
    ${link ? `<p class="mt-m" data-reveal><a class="link-arrow" href="${r}pro-shkolu/">Більше про школу та викладачів ${icon(r, "arrow-right")}</a></p>` : ""}
  </div>
</section>`;

export const videoBlock = (r) => `
<div class="video" data-video>
  ${pic(r, "video-poster", "Кадр з відео про автошколу «Драйв + 7»", { sizes: "(min-width: 1024px) 60vw, 100vw" })}
  <button class="video__btn" type="button" data-src="${r}assets/video/drive7.mp4" aria-label="Відтворити відео про автошколу (1 хв 25 с)">
    <span class="video__play"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l14 8-14 8z"/></svg></span>
    <span class="video__caption">«Драйв + 7» — ваш шлях до свободи на дорозі</span>
    <span class="video__time">1:25</span>
  </button>
</div>`;

export const media = (r) => `
<section class="section" id="atmosfera" aria-labelledby="media-title">
  <div class="container">
    ${sectionHead({ eyebrow: "Атмосфера", title: "Подивіться, як у нас навчаються", lead: "Класи для теорії, навчальний майданчик, автомобілі та люди, з якими ви сядете за кермо.", split: true, id: "media-title" })}
    <div class="media-grid">
      <div data-reveal>${videoBlock(r)}</div>
      <div class="mosaic" data-reveal style="--d:.08s">
        <a href="${r}gallery/" aria-label="Галерея: навчальний майданчик">${pic(r, "autodrome", "Навчальний майданчик з розміткою", { sizes: "(min-width: 1024px) 18vw, 50vw" })}</a>
        <a href="${r}gallery/" aria-label="Галерея: заняття в класі">${pic(r, "theory-students", "Учні на теоретичному занятті", { sizes: "(min-width: 1024px) 18vw, 50vw" })}</a>
        <a href="${r}gallery/" aria-label="Галерея: навчальний автомобіль">${pic(r, "car-red", "Учениця біля червоного навчального автомобіля", { sizes: "(min-width: 1024px) 18vw, 50vw" })}</a>
        <a href="${r}gallery/">${pic(r, "autodrome-quad", "Заняття на квадроциклі", { sizes: "(min-width: 1024px) 18vw, 50vw" })}<span class="mosaic__more">${icon(r, "arrow-up-right")}Вся галерея<br>42 фото та відео</span></a>
      </div>
    </div>
  </div>
</section>`;

export const docsPay = (r) => `
<section class="section" id="dokumenty" aria-label="Документи та оплата">
  <div class="container docs">
    <div class="docs__card" data-reveal>
      <span class="eyebrow">Для вступу</span>
      <h2>Документи, які знадобляться</h2>
      <ul class="docs__list">
        ${DOCS.map((d) => `<li><span class="icon-box">${icon(r, d.i)}</span><span>${d.t}${d.s ? `<small>${d.s}</small>` : ""}</span></li>`).join("")}
      </ul>
    </div>
    <div class="pay" id="oplata" data-reveal style="--d:.08s">
      <svg class="pay__wheel" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2.5"/><path d="M12 14.5V22M9.6 11.3 2.4 9.5M14.4 11.3l7.2-1.8"/></svg>
      <span class="eyebrow">Оплата</span>
      <h2>Навчання можна оплачувати частинами</h2>
      <p>Не потрібно вносити всю суму одразу. Залиште заявку — розповімо про вартість і порядок оплати для обраної категорії.</p>
      <ol class="pay__steps"><li>Залишаєте заявку або телефонуєте</li><li>Розповідаємо вартість для вашої категорії</li><li>Домовляємося про оплату частинами</li></ol>
      <div class="pay__actions">
        <button class="btn btn--white btn--lg" type="button" data-modal="lead" data-intent="price">Дізнатися вартість ${icon(r, "arrow-right", "icon--arrow")}</button>
        <a class="btn btn--ghost-light btn--lg" href="tel:${S.phone}">${icon(r, "phone")}Зателефонувати</a>
      </div>
    </div>
  </div>
</section>`;

export const FAQ = {
  duration: {
    q: "Скільки часу триває навчання в автошколі?",
    a: `<p>Загальна тривалість навчання разом зі складанням іспитів у сервісному центрі МВС — орієнтовно <strong>6 місяців</strong>.</p>
<ul><li><strong>Теоретична підготовка — ≈ 1,5 місяця.</strong> Заняття за сталим графіком: правила та знаки, будова автомобіля, етика поведінки на дорозі, перша медична допомога. Потім — теоретичний іспит у сервісному центрі (результат дійсний 1 рік).</li>
<li><strong>Практична підготовка — ≈ 2 місяці</strong> (буває і довше — усе залежить від вас). Атестований інструктор, навчальний транспортний засіб, графік узгоджуєте індивідуально.</li>
<li>Далі — внутрішній іспит в автошколі, свідоцтво про завершення навчання і заключний етап — практичний іспит у сервісному центрі МВС.</li></ul>`,
    plain: "Загальна тривалість навчання разом зі складанням іспитів у сервісному центрі МВС — орієнтовно 6 місяців: теоретична підготовка близько 1,5 місяця, практична — близько 2 місяців (буває і довше, все залежить від вас).",
  },
  age: {
    q: "Чи можна навчатися та здавати на права в 16 років?",
    a: `<p>Так. Мінімальний вік для складання іспитів і отримання посвідчення водія — <strong>16 років</strong>: це категорії <strong>A1 і A</strong> (мопеди та мотоцикли). З <strong>18 років</strong> можна претендувати на категорії <strong>B1 і B</strong> (квадроцикли, легкові автомобілі).</p>`,
    plain: "Так. Мінімальний вік для складання іспитів і отримання посвідчення водія — 16 років для категорій A1 і A (мопеди та мотоцикли). З 18 років — категорії B1 і B (квадроцикли, легкові автомобілі).",
  },
  practice: {
    q: "Чи можна пройти лише практичні заняття?",
    a: `<p>Так, в автошколі «Драйв + 7» можна записатися на <strong>індивідуальне практичне заняття з інструктором</strong>.</p>`,
    plain: "Так, в автошколі «Драйв + 7» можна записатися на індивідуальне практичне заняття з інструктором.",
  },
  installments: {
    q: "Чи можна оплатити навчання частинами?",
    a: `<p>Так, автошкола «Драйв + 7» має можливість <strong>оплати навчання частинами</strong>. Деталі та вартість для вашої категорії підкажемо телефоном.</p>`,
    plain: "Так, автошкола «Драйв + 7» має можливість оплати навчання частинами.",
  },
  certificate: {
    q: "Який документ я отримаю після навчання?",
    a: `<p>Навчальний процес завершується випускними іспитами та видачею <strong>свідоцтва про закінчення навчання державного зразка</strong>. Після цього ви складаєте практичний іспит у сервісному центрі МВС.</p>`,
    plain: "Навчальний процес завершується випускними іспитами та видачею свідоцтва про закінчення навчання державного зразка. Після цього — практичний іспит у сервісному центрі МВС.",
  },
  transmission: {
    q: "Чи можна навчатися на автомобілі з автоматичною коробкою передач?",
    a: `<p>Так. Для категорії B можна обрати навчальний автомобіль з <strong>автоматичною або механічною</strong> коробкою передач.</p>`,
    plain: "Так. Для категорії B можна обрати навчальний автомобіль з автоматичною або механічною коробкою передач.",
  },
  docs: {
    q: "Які документи потрібні для вступу?",
    a: `<ul>${DOCS.map((d) => `<li>${d.t}${d.s ? ` — ${d.s}` : ""}</li>`).join("")}</ul>`,
    plain: "Паспорт громадянина України, ідентифікаційний код, виписка про місце проживання (якщо у вас ID-картка), медична довідка про придатність до керування транспортним засобом, фотографія 3×4 (1 шт.).",
  },
  theory: {
    q: "Як проходять теоретичні заняття?",
    a: `<p>Теорію можна проходити <strong>онлайн та офлайн</strong>. Офлайн-заняття відбуваються в спеціально обладнаних класах із новітніми засобами навчання, у невеликих групах. Викладач грамотно й без поспіху пояснює матеріал і приділяє увагу кожному.</p><p>Курс включає: ${THEORY.map((t) => `«${t}»`).join(", ")}.</p>`,
    plain: "Теорію можна проходити онлайн та офлайн: у спеціально обладнаних класах із новітніми засобами навчання, у невеликих групах.",
  },
  instructor: {
    q: "Хто проводить практичні заняття і як складається графік?",
    a: `<p>Ми надаємо <strong>атестованого інструктора та навчальний транспортний засіб</strong>. Графік практичних занять узгоджуєте з інструктором індивідуально. Заняття проходять на спеціально розроблених маршрутах.</p>`,
    plain: "Автошкола надає атестованого інструктора та навчальний транспортний засіб, графік практичних занять узгоджується індивідуально.",
  },
  exams: {
    q: "Де складаються іспити?",
    a: `<ul><li><strong>Теоретичний іспит</strong> — у сервісному центрі МВС після теоретичного курсу. Результат дійсний 1 рік.</li><li><strong>Внутрішній практичний іспит</strong> — в автошколі після практичної підготовки.</li><li><strong>Практичний іспит</strong> — у сервісному центрі МВС, це заключний етап.</li></ul>`,
    plain: "Теоретичний і практичний іспити складаються в сервісному центрі МВС (результат теоретичного дійсний 1 рік), внутрішній практичний іспит — в автошколі.",
  },
  categories: {
    q: "На які категорії можна навчатися?",
    a: `<ul>${CATEGORIES.map((c) => `<li><strong>${c.id}</strong> — ${c.kind.toLowerCase()} (з ${c.age} років)</li>`).join("")}</ul>`,
    plain: "A1 — мопеди та моторолери, A — мотоцикли (з 16 років), B1 — квадро- і трицикли, B — легкові автомобілі (з 18 років).",
  },
  price: {
    q: "Скільки коштує навчання?",
    a: `<p>Вартість залежить від категорії. Зателефонуйте за номером <a href="tel:${S.phone}"><strong>${S.phoneText}</strong></a> або залиште заявку — розповімо актуальні умови. Навчання можна оплачувати частинами.</p>`,
    plain: `Вартість залежить від категорії — зателефонуйте ${S.phoneText} або залиште заявку на сайті. Навчання можна оплачувати частинами.`,
  },
};

export const faqItems = (keys, open = -1) => keys.map((k, i) => `<details${i === open ? " open" : ""}><summary>${FAQ[k].q}<span class="faq__toggle" aria-hidden="true"></span></summary><div class="faq__answer">${FAQ[k].a}</div></details>`).join("");

export const helpCard = (r) => `
<div class="help-card">
  <div class="help-card__people">${["vasyl", "dmytro", "orest"].map((s) => `<img src="${r}assets/img/instructor-${s}-480.webp" width="52" height="52" alt="" loading="lazy">`).join("")}</div>
  <strong>Залишились запитання?</strong>
  <a class="phone-link" href="tel:${S.phone}">${icon(r, "phone")}${S.phoneText}</a>
  ${socials(r)}
</div>`;

export const faqHome = (r) => `
<section class="section section--paper" id="faq" aria-labelledby="faq-title">
  <div class="container faq-wrap">
    <div class="faq-aside" data-reveal>
      <span class="eyebrow">FAQ</span>
      <h2 class="h2 mt-s" id="faq-title">Часті запитання</h2>
      <p class="lead">Коротко про терміни, вік, оплату та документи. Не знайшли відповіді — зателефонуйте або напишіть.</p>
      ${helpCard(r)}
    </div>
    <div data-reveal>
      <div class="faq">${faqItems(["duration", "age", "practice", "installments", "certificate"], 0)}</div>
      <p class="mt-m"><a class="link-arrow" href="${r}faq/">Усі запитання та відповіді ${icon(r, "arrow-right")}</a></p>
    </div>
  </div>
</section>`;

export const cta = (r, { title = "Готові сісти за кермо?", source = "cta" } = {}) => `
<section class="section section--dark cta" id="zapys" aria-labelledby="cta-title">
  ${tread()}
  <div class="container cta__grid">
    <div data-reveal>
      <span class="eyebrow">Запис на навчання</span>
      <h2 class="cta__title" id="cta-title">${title}</h2>
      <p class="lead">Потрібна консультація, залишились запитання чи вже готові записатися на навчання? Залиште заявку — ми зателефонуємо.</p>
      <ul class="contact-list">
        <li><a href="tel:${S.phone}"><span class="icon-box">${icon(r, "phone")}</span><span><small>Телефонуйте</small><b>${S.phoneText}</b></span></a></li>
        <li><a href="mailto:${S.email}"><span class="icon-box">${icon(r, "mail")}</span><span><small>Пишіть</small><b>${S.email}</b></span></a></li>
        <li><a href="${r}kontakti/#karta"><span class="icon-box">${icon(r, "map-pin")}</span><span><small>Знаходимося</small><b>м. ${S.city}</b></span></a></li>
      </ul>
      ${socials(r)}
    </div>
    <div class="form-card" data-reveal style="--d:.1s">
      <h3 class="form-card__title">Записатися на навчання</h3>
      <p class="form-card__sub">Залиште контакти — ми зателефонуємо та відповімо на всі запитання.</p>
      ${leadForm(r, { variant: "card", source })}
    </div>
  </div>
</section>`;

export const pageHero = (r, { crumbs, eyebrow, title, lead, actions = "", media = "", aside = "" }) => `
<section class="page-hero">
  <div class="container">
    <nav aria-label="Навігаційний ланцюжок"><ol class="crumbs"><li><a href="${r || "./"}">Головна</a></li>${crumbs.map((c) => (c.href ? `<li><a href="${r}${c.href}">${c.label}</a></li>` : `<li aria-current="page">${c.label}</li>`)).join("")}</ol></nav>
    <div class="page-hero__grid">
      <div data-reveal><span class="eyebrow">${eyebrow}</span><h1>${title}</h1></div>
      <div data-reveal style="--d:.08s"><p class="lead">${lead}</p>${actions ? `<div class="page-hero__actions">${actions}</div>` : ""}${aside}</div>
    </div>
    ${media ? `<div class="page-hero__media" data-reveal>${media}</div>` : ""}
  </div>
</section>`;

export const breadcrumbLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
});
