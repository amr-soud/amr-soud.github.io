(() => {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const UI = {
    navWork: { ar: "أعمالي", en: "Work" },
    navAbout: { ar: "نبذة", en: "About" },
    navContact: { ar: "تواصل", en: "Contact" },
    whatsappMe: { ar: "تواصل عبر واتساب", en: "Message me on WhatsApp" },
    seeWork: { ar: "شاهد الأعمال", en: "See the work" },
    workTitle: { ar: "الأعمال", en: "Selected work" },
    workLead: { ar: "اختر المجال الذي يهمك لعرض أعماله.", en: "Choose an area to see its projects." },
    tools: { ar: "الأدوات:", en: "Tools:" },
    care: { ar: "يُحفظ بعيدًا عن الأفكار المكررة.", en: "Keep away from recycled ideas." },
    servicesTitle: { ar: "الخدمات", en: "Services" },
    ask: { ar: "اطلب الخدمة", en: "Request this" },
    fName: { ar: "الاسم", en: "Your name" },
    fKind: { ar: "الخدمة المطلوبة", en: "Service" },
    fIdea: { ar: "تفاصيل المشروع", en: "Project details" },
    send: { ar: "إرسال عبر واتساب", en: "Send on WhatsApp" },
    close: { ar: "إغلاق", en: "Close" },
    watch: { ar: "شاهد على تيك توك", en: "Watch on TikTok" },
    pause: { ar: "إيقاف حركة الشريط", en: "Pause the moving tape" },
    change: { ar: "تغيير التصميم على التيشيرت", en: "Change the print on the shirt" },
    wear: { ar: "عرض على التيشيرت: تصميم", en: "Put on the shirt: design" },
    hello: { ar: "مرحبًا عمرو، اطلعت على موقعك وأود مناقشة مشروع.", en: "Hi Amr, I saw your website and I'd like to discuss a project." }
  };

  let lang = "ar";
  try { lang = localStorage.getItem("lang") || lang; } catch {}
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "ar" || q === "en") lang = q;

  const tr = o => (o[lang] || o.ar || "").replaceAll("{name}", S.name[lang]);
  const at = path => path.split(".").reduce((o, k) => o[k], S);
  const wa = text => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;
  const el = (tag, props = {}, ...kids) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids);
    return n;
  };

  // Temporary artwork shown wherever an image file is missing.
  const pal = [["#ffd21f", "#0a0a0a", "#ff4b33"], ["#ff4b33", "#fff", "#0a0a0a"], ["#0a0a0a", "#ffd21f", "#fff"], ["#bfe3ff", "#2436ff", "#ff4b33"], ["#fff", "#ff4b33", "#2436ff"], ["#0c7a4d", "#ffd21f", "#fff"]];
  const motif = [
    (a, b) => `<circle cx="200" cy="200" r="130" fill="${a}"/><circle cx="200" cy="200" r="70" fill="${b}"/>`,
    (a, b) => `<path d="M60 330 200 70l140 260z" fill="${a}"/><circle cx="200" cy="255" r="45" fill="${b}"/>`,
    (a, b) => `<path d="M60 80h130v130H60zM210 210h130v130H210z" fill="${a}"/><circle cx="275" cy="145" r="65" fill="${b}"/><circle cx="125" cy="275" r="65" fill="${b}"/>`,
    (a, b) => `<path d="M40 210q160-190 320 0-160 190-320 0z" fill="${a}"/><circle cx="200" cy="210" r="56" fill="${b}"/>`,
    (a, b) => `<path d="M200 50 235 160 350 160 257 228 292 340 200 272 108 340 143 228 50 160 165 160z" fill="${a}"/><circle cx="200" cy="205" r="34" fill="${b}"/>`,
    (a, b) => `<path d="M40 130q80-90 160 0t160 0v60q-80 90-160 0t-160 0zM40 260q80-90 160 0t160 0v60q-80 90-160 0t-160 0z" fill="${a}"/><circle cx="200" cy="225" r="26" fill="${b}"/>`
  ];
  const art = i => {
    const [bg, a, b] = pal[i % 6];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 400 500"><rect width="400" height="500" fill="${bg}"/>${motif[(i * 5 + (i / 6 | 0)) % 6](a, b)}<text x="200" y="440" text-anchor="middle" font-family="Tahoma,sans-serif" font-weight="700" font-size="34" fill="${a}">${lang === "ar" ? "مكان تصميمك" : "Your work here"}</text></svg>`;
    return "data:image/svg+xml," + encodeURIComponent(svg);
  };
  const pic = (src, i, alt = "") => {
    const im = el("img", { alt });
    im.onerror = () => { im.onerror = null; im.src = art(i); };
    im.src = src;
    return im;
  };

  // Every image gets a stable number so its temporary artwork never changes.
  let n = 0;
  const folders = S.work.filter(w => w.images.length).map( // an empty folder stays hidden
    w => ({ ...w, shots: w.images.map(m => ({ src: m.poster || m, video: m.video, tiktok: m.tiktok, i: n++ })) }));
  const most = Math.max(...folders.map(f => f.shots.length));
  const hung = [];
  for (let r = 0; r < most; r++) for (const f of folders) if (f.shots[r]) hung.push(f.shots[r]);
  hung.length = Math.min(hung.length, 4);
  const spots = ["--x:64%;--w:22%;--drop:6.6cqw;--r:2deg", "--x:87%;--w:18%;--drop:14cqw;--r:-3deg", "--x:60%;--w:20%;--drop:51cqw;--r:-2deg", "--x:84%;--w:22%;--drop:48cqw;--r:3deg"];

  let worn = Math.min(1, hung.length - 1); // start with a design, not a photo
  const wear = (k, move = true) => {
    if (!hung.length) return;
    worn = k % hung.length;
    const { src, i } = hung[worn];
    const probe = new Image();
    const mine = worn;
    const put = u => { if (mine === worn) $("#print").setAttribute("href", u); };
    probe.onload = () => put(src);
    probe.onerror = () => put(art(i));
    probe.src = src;
    $$(".piece").forEach((p, j) => p.setAttribute("aria-pressed", j === worn));
    if (move) {
      const s = $("#shirt");
      s.classList.remove("wear");
      void s.getBoundingClientRect();
      s.classList.add("wear");
    }
  };

  const open = f => {
    $("#dtitle").textContent = tr(f.title);
    $(".shots").replaceChildren(...f.shots.map(({ src, video, tiktok, i }, k) => {
      const label = `${tr(f.title)} ${k + 1}`;
      if (tiktok) return el("a", { className: "clip", href: `https://www.tiktok.com/@atlas_eg_/video/${tiktok}`, target: "_blank", rel: "noopener" }, pic(src, i, label), el("span", {}, tr(UI.watch)));
      if (!video) return pic(src, i, label);
      const v = el("video", { src: video, poster: src, controls: true, playsInline: true, preload: "metadata" });
      v.setAttribute("aria-label", label);
      return v;
    }));
    $("dialog").showModal();
    $("dialog").scrollTop = 0;
  };

  const render = () => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = `${S.name[lang]} | ${tr(S.work[0].title)}`;
    $$("[data-t]").forEach(e => e.textContent = tr(UI[e.dataset.t]));
    $$("[data-c]").forEach(e => e.textContent = tr(at(e.dataset.c)));
    $$("[data-wa]").forEach(e => { e.href = wa(tr(UI.hello)); e.target = "_blank"; e.rel = "noopener"; });

    $("#lang").textContent = lang === "ar" ? "English" : "العربية";
    $("#lang").lang = lang === "ar" ? "en" : "ar";
    $("#pause").setAttribute("aria-label", tr(UI.pause));
    $("#shirt").setAttribute("aria-label", tr(UI.change));

    $("#hung").replaceChildren(...hung.map(({ src, i }, k) => {
      const b = el("button", { type: "button", className: "piece", onclick: () => wear(k) }, pic(src, i));
      b.style.cssText = spots[k];
      b.setAttribute("aria-label", `${tr(UI.wear)} ${k + 1}`);
      return b;
    }));
    wear(worn, false);

    const words = Array.from({ length: 4 }, () => S.services.map(s => tr(s.title))).flat();
    const strip = () => words.map(w => {
      const s = el("span", {}, w);
      s.insertAdjacentHTML("beforeend", '<svg><use href="#hanger"/></svg>');
      return s;
    });
    $(".tape-in").replaceChildren(...strip(), ...strip());

    $(".folders").replaceChildren(...folders.map(f => {
      const count = f.shots.length;
      const label = lang === "en" ? `${count} ${count === 1 ? "piece" : "pieces"}`
        : count === 1 ? "عمل واحد" : count === 2 ? "عملين" : `${count} ${count < 11 ? "أعمال" : "عمل"}`;
      const b = el("button", { type: "button", className: "folder", onclick: () => open(f) },
        el("span", { className: "peek" }, ...f.shots.slice(0, 3).map(s => pic(s.src, s.i))),
        el("span", { className: "front" }, el("b", {}, tr(f.title)), el("small", {}, tr(f.note)), el("small", {}, label)));
      b.style.setProperty("--c", f.color);
      return b;
    }));

    $(".services ul").replaceChildren(...S.services.map((s, k) =>
      el("li", {}, el("h3", {}, tr(s.title)), el("p", {}, tr(s.text)),
        el("a", { className: "link", href: "#contact", onclick: () => { $("form").kind.selectedIndex = k; } }, tr(UI.ask)))));

    const kind = $("form").kind, keep = Math.max(0, kind.selectedIndex);
    kind.replaceChildren(...[...S.services.map(s => s.title), S.contact.other].map(t => el("option", {}, tr(t))));
    kind.selectedIndex = keep;

    const photo = $("#photo");
    photo.alt = S.name[lang];
    photo.onerror = () => {
      photo.onerror = null;
      photo.src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#fff"/><circle cx="200" cy="190" r="85" fill="#0a0a0a"/><path d="M50 440q0-140 150-140t150 140z" fill="#0a0a0a"/><text x="200" y="480" text-anchor="middle" font-family="Tahoma" font-weight="700" font-size="28">${lang === "ar" ? "مكان صورتك" : "Your photo here"}</text></svg>`);
    };
    photo.src = S.photo;
  };

  // One-time setup
  document.documentElement.style.setProperty("--main", S.colors.main);
  document.documentElement.style.setProperty("--tape", S.colors.tape);
  document.documentElement.style.setProperty("--ink", S.colors.ink);
  if (S.logo) $("#mark").replaceChildren(el("img", { src: S.logo, alt: "" }));
  $("#tools").textContent = S.tools.join(", ");
  $("#year").textContent = new Date().getFullYear();
  $(".social").replaceChildren(...Object.entries(S.links).filter(([, u]) => u)
    .map(([t, u]) => el("a", { className: "link", href: u, target: "_blank", rel: "noopener" }, t)));

  $("#lang").onclick = () => {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("lang", lang); } catch {}
    render();
  };
  $("#shirt").onclick = () => wear(worn + 1);
  $("#pause").onclick = e => {
    const p = $(".tape").classList.toggle("paused");
    e.currentTarget.setAttribute("aria-pressed", p);
  };
  $("#close").onclick = () => $("dialog").close();
  $("dialog").onclose = () => $(".shots").replaceChildren(); // also stops any playing video
  $("dialog").onclick = e => { if (e.target === e.currentTarget) e.currentTarget.close(); };
  $("form").onsubmit = e => {
    e.preventDefault();
    const f = e.target;
    window.open(wa(`${tr(UI.fName)}: ${f.name.value}\n${tr(UI.fKind)}: ${f.kind.value}\n${tr(UI.fIdea)}: ${f.idea.value}`), "_blank", "noopener");
  };
  addEventListener("pointermove", e => {
    const r = $("#shirt").getBoundingClientRect();
    const x = e.clientX - (r.left + r.width * .46), y = e.clientY - (r.top + r.height * .32);
    const d = Math.hypot(x, y) || 1, m = Math.min(9, d / 20);
    $("#pupils").setAttribute("transform", `translate(${x / d * m} ${y / d * m})`);
  }, { passive: true });

  render();
})();
