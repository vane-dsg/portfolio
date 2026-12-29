import { useRef } from "react";
import { useGSAP, gsap, MOTION } from "../../animacao.js";
import { useTexts } from "../../conteudo/index.js";

/* Visualizador de imagens do case. Clique numa imagem: ela sai do lugar e cresce até o centro da tela, sobre o fundo escurecido e borrado.
   Clique na imagem amplia no ponto clicado (outro clique volta); ampliada, arrasta para mover. Pinça do trackpad
   (ctrl + rolagem) ou dos dedos dá zoom; +/- também. Setas (botões, ← → ou deslizar o dedo) passam pelas imagens
   da mesma seção, com o contador "2 / 5". A legenda da página acompanha a imagem e some enquanto há zoom. Clique fora, X ou Esc fecham, e a imagem volta para o lugar dela. */
const VW_EASE = "power4.out",
  VW_DUR = 0.6;

const VW_ICON = d => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {d}
  </svg>
);

// legenda de uma imagem do case: a que vem em data-vw (viewerCaption) ou a da própria figura
const captionOf = t => {
  const clean = el => {
    const c = el.cloneNode(true);
    c.querySelectorAll("a").forEach(a => {
      if (a.textContent.includes("↗")) a.remove();
    });
    return c.textContent
      .replace(/\s+/g, " ")
      .replace(/ ([.,])/g, "$1")
      .trim();
  };
  const vw = t.closest("[data-vw]");
  if (vw) {
    const c = JSON.parse(vw.dataset.vw);
    return { ...c, text: c.text || [], pins: vw.querySelectorAll(":scope > .st-pin") };
  }
  const own = t.closest("figure")?.querySelector("figcaption");
  return { title: "", text: own ? [clean(own)] : [] };
};

export function ImageViewer() {
  const ref = useRef(null);
  const L = useTexts().viewer;
  const labels = useRef(L);
  labels.current = L;
  useGSAP(
    () => {
      const vw = ref.current,
        host = vw.closest(".cv"),
        q = s => vw.querySelector(s);
      const backdrop = q(".vw-backdrop"),
        stage = q(".vw-stage"),
        img = q(".vw-img"),
        ui = q(".vw-ui");
      const closeBtn = q(".vw-close"),
        prevBtn = q(".vw-prev"),
        nextBtn = q(".vw-next"),
        countEl = q(".vw-count"),
        cap = q(".vw-cap"),
        pinsEl = q(".vw-pins");
      let still = false,
        st = null,
        busy = false,
        settleT = 0;
      const mm = gsap.matchMedia();
      mm.add(MOTION, ({ conditions }) => {
        still = conditions.reduce;
      });
      gsap.set(img, { transformOrigin: "0 0" });
      gsap.set(ui, { autoAlpha: 0 });
      // imagens da mesma seção do case, na ordem da página (a capa fica sozinha)
      const groupOf = t => {
        const sec = t.closest("section");
        if (!sec) return [t];
        return [...sec.querySelectorAll("[data-viewer]")].filter(n => n.querySelector("img") && n.offsetParent !== null);
      };
      const syncNav = () => {
        const n = st.group.length,
          i = st.index;
        vw.classList.toggle("has-nav", n > 1);
        prevBtn.disabled = i <= 0;
        nextBtn.disabled = i >= n - 1;
        countEl.textContent = n > 1 ? `${i + 1} / ${n}` : "";
      };
      const radiusOf = el => parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
      // nitidez no zoom: durante o gesto a imagem só é esticada; quando ele para, é redesenhada no tamanho real (st.cs = escala assentada)
      const size = cs => {
        st.cs = cs;
        gsap.set(img, { width: st.bw * cs, height: st.bh * cs });
      };
      const settle = () => {
        if (!st || busy || pts.size) return;
        size(Math.min(st.s, st.nw / st.bw));
        gsap.set(img, { x: st.tx, y: st.ty, scale: st.s / st.cs });
      };
      const apply = (wait = 140) => {
        gsap.set(img, { x: st.tx, y: st.ty, scale: st.s / st.cs });
        clearTimeout(settleT);
        if (st.cs !== Math.min(st.s, st.nw / st.bw)) settleT = setTimeout(settle, wait);
        const z = st.s > 1.01;
        vw.classList.toggle("is-zoomed", z);
        if (z !== st.z) {
          st.z = z;
          gsap.to([cap, pinsEl], { autoAlpha: z ? 0 : 1, duration: still ? 0 : 0.2, overwrite: true });
        } // com zoom, só a imagem
      };
      // tamanho em que a imagem cabe inteira na tela (escala 1); foto não passa do tamanho real
      const fit = () => {
        const W = innerWidth,
          H = innerHeight,
          small = W < 700;
        let padX = small ? (pinsEl.firstChild ? 30 : 16) : 64;
        const padY = 72;
        if (!small && st.group.length > 1) padX = Math.max(padX, 76); // espaço para as setas
        // a legenda fica embaixo da imagem; ao lado, quando a imagem é em pé e sobra largura
        const G = small ? 12 : 16,
          fitIn = (w, h) => {
            const k = Math.min(w / st.nw, h / st.nh, 1);
            st.bw = st.nw * k;
            st.bh = st.nh * k;
          };
        const side = W >= 900 && st.nh > st.nw,
          cw = 340;
        cap.hidden = !cap.textContent;
        let ch = 0,
          extra = 0;
        if (!cap.hidden && side) {
          gsap.set(cap, { width: cw });
          ch = cap.offsetHeight;
          if (st.wide && ch > H - padY * 2) {
            cap.hidden = true;
            ch = 0;
          }
          extra = cap.hidden ? 0 : cw + 40;
          fitIn(W - padX * 2 - extra, H - padY * 2);
        } else {
          fitIn(W - padX * 2, H - padY * 2);
          for (let i = 0; i < 3 && !cap.hidden; i++) {
            gsap.set(cap, { width: Math.min(Math.max(st.bw, 280), st.wide ? 1080 : 820, W - padX * 2) });
            ch = cap.offsetHeight;
            if (ch > H * 0.4) {
              cap.hidden = true;
              ch = 0;
            } // tela baixa demais: a imagem tem prioridade
            fitIn(W - padX * 2, H - padY * 2 - (ch ? ch + G : 0));
          }
        }
        size(1);
        st.fx = (W - st.bw - extra) / 2;
        st.fy = (H - st.bh - (!extra && ch ? ch + G : 0)) / 2;
        const capW = cap.offsetWidth;
        gsap.set(
          cap,
          extra
            ? { x: st.fx + st.bw + 40, y: Math.max(padY, (H - ch) / 2) }
            : { x: capW > st.bw ? (W - capW) / 2 : st.fx, y: st.fy + st.bh + G },
        );
        gsap.set(pinsEl, { x: st.fx, y: st.fy, width: st.bw, height: st.bh });
        st.s = 1;
        st.tx = st.fx;
        st.ty = st.fy;
        st.maxS = Math.max(3, (st.nw / st.bw) * 1.6); // até ~1,6× o tamanho real do arquivo
      };
      const load = t => {
        const src = t.querySelector("img");
        Object.assign(st, {
          trigger: t,
          src,
          nw: src.naturalWidth || +src.getAttribute("width"),
          nh: src.naturalHeight || +src.getAttribute("height"),
        });
        img.src = src.currentSrc || src.src;
        img.alt = src.alt || "";
        const c = captionOf(t);
        cap.replaceChildren(
          ...[c.title && ["vw-cap-t", c.title], ...c.text.map(x => ["", x])].filter(Boolean).map(([cl, x]) => {
            const p = document.createElement("p");
            if (cl) p.className = cl;
            p.textContent = x;
            return p;
          }),
        );
        st.wide = c.notes?.length > 1;
        if (c.notes?.length) {
          // os textos numerados, com o mesmo desenho da página
          const el = (tag, cl, x) => {
              const n = document.createElement(tag);
              if (cl) n.className = cl;
              if (x) n.textContent = x;
              return n;
            },
            list = el("div", "vw-notes");
          c.notes.forEach(([h, x], i) => {
            const row = el("div", "sg-note"),
              p = el("p"),
              k = el("span", "st-num", String((c.from || 1) + i).padStart(2, "0"));
            k.setAttribute("aria-hidden", "true");
            p.append(el("strong", "", h), x);
            row.append(k, p);
            list.append(row);
          });
          cap.append(list);
        }
        pinsEl.replaceChildren(...[...(c.pins || [])].map(n => n.cloneNode(true)));
        vw.setAttribute("aria-label", t.getAttribute("aria-label") || labels.current.enlarged);
      };
      const showUi = on => gsap.to(ui, { autoAlpha: on ? 1 : 0, duration: still ? 0 : on ? 0.3 : 0.2, overwrite: true });
      const ready = () => {
        busy = false;
        vw.classList.add("is-ready");
        showUi(true);
        closeBtn.focus({ preventScroll: true });
      };

      const open = t => {
        if (st || busy || !t.querySelector("img")) return;
        st = {};
        load(t);
        st.group = groupOf(t);
        st.index = Math.max(0, st.group.indexOf(t));
        vw.hidden = false;
        vw.className = "vw";
        syncNav();
        fit();
        const r = st.src.getBoundingClientRect(),
          s0 = r.width / st.bw,
          rad = radiusOf(st.src);
        apply();
        t.style.visibility = "hidden";
        if (still) {
          gsap.set(backdrop, { opacity: 1 });
          return ready();
        }
        busy = true;
        gsap.fromTo(
          img,
          { x: r.left, y: r.top, scale: s0, borderRadius: rad / s0 },
          { x: st.tx, y: st.ty, scale: 1, borderRadius: 10, duration: VW_DUR, ease: VW_EASE, onComplete: ready },
        );
        gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: VW_DUR * 0.8, ease: "power1.inOut" });
      };
      const go = dir => {
        if (!st || busy) return;
        const i = st.index + dir;
        if (i < 0 || i >= st.group.length) return;
        const t = st.group[i];
        if (!t.querySelector("img")) return;
        st.trigger.style.visibility = "";
        t.scrollIntoView({ block: "center", behavior: "auto" }); // a página anda por trás: ao fechar, a imagem volta ao lugar certo
        t.style.visibility = "hidden";
        clearTimeout(settleT);
        load(t);
        st.index = i;
        vw.className = "vw is-ready";
        syncNav();
        fit();
        apply();
        if (!still) {
          gsap.fromTo(img, { opacity: 0, x: st.tx + dir * 40 }, { opacity: 1, x: st.tx, duration: 0.32, ease: VW_EASE });
          gsap.fromTo([cap, pinsEl], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.32, overwrite: true });
        }
      };
      const close = () => {
        if (!st || busy) return;
        const cur = st,
          t = cur.trigger;
        vw.classList.remove("is-ready");
        showUi(false);
        const done = () => {
          busy = false;
          vw.hidden = true;
          vw.className = "vw";
          t.style.visibility = "";
          clearTimeout(settleT);
          gsap.killTweensOf([img, backdrop]);
          img.removeAttribute("src");
          gsap.set(img, { clearProps: "all" });
          gsap.set(img, { transformOrigin: "0 0" });
          st = null;
          t.focus({ preventScroll: true });
        };
        if (still) return done();
        busy = true;
        const r = cur.src.getBoundingClientRect(),
          k = r.width / (cur.bw * cur.cs); // volta para o lugar de origem (mesmo se a janela mudou)
        gsap.to(img, {
          x: r.left,
          y: r.top,
          scale: k,
          borderRadius: radiusOf(cur.src) / k,
          duration: VW_DUR,
          ease: VW_EASE,
          onComplete: done,
        });
        gsap.to(backdrop, { opacity: 0, duration: VW_DUR * 0.8, ease: "power1.inOut" });
      };

      const zoomAt = (cx, cy, ns, wait) => {
        ns = Math.max(0.6, Math.min(st.maxS, ns));
        st.tx = cx - (cx - st.tx) * (ns / st.s);
        st.ty = cy - (cy - st.ty) * (ns / st.s);
        st.s = ns;
        apply(wait);
      };
      const onImage = (x, y) => {
        const r = img.getBoundingClientRect();
        return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      };
      // clique na imagem: amplia no ponto clicado; ampliada, volta ao tamanho inteiro (animado)
      const toggleZoom = (x, y) => {
        const from = { x: gsap.getProperty(img, "x"), y: gsap.getProperty(img, "y"), k: gsap.getProperty(img, "scale") * st.cs };
        if (st.s > 1.01) {
          st.s = 1;
          st.tx = st.fx;
          st.ty = st.fy;
          size(1);
          apply(500);
        } else zoomAt(x, y, Math.max(2.2, st.nw / st.bw), 500);
        if (!still) gsap.from(img, { x: from.x, y: from.y, scale: from.k / st.cs, duration: 0.38, ease: VW_EASE });
      };
      // pinça do trackpad (chega como ctrl + rolagem) dá zoom; a rolagem comum só move a imagem ampliada
      const onWheel = e => {
        e.preventDefault();
        if (!st || busy) return;
        const k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
        if (e.ctrlKey || e.metaKey) zoomAt(e.clientX, e.clientY, st.s * Math.exp(-e.deltaY * k * 0.01));
        else if (st.s > 1.01) {
          st.tx -= e.deltaX * k;
          st.ty -= e.deltaY * k;
          apply();
        }
      };

      // arrastar (mãozinha), pinça no toque e deslizar para o lado
      const pts = new Map();
      let pinch = null,
        moved = false,
        swipe = null;
      const down = e => {
        if (!st || busy || (e.button !== undefined && e.button !== 0)) return;
        moved = false;
        swipe = st.s <= 1.01 ? { x: e.clientX, y: e.clientY } : null;
        if (st.s <= 1.01 && e.pointerType === "mouse") return; // sem zoom, o mouse só clica
        stage.setPointerCapture(e.pointerId);
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        stage.classList.add("is-dragging");
        if (pts.size === 2) {
          const p = [...pts.values()];
          pinch = { d: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y), s: st.s };
        }
      };
      const move = e => {
        if (!st || !pts.has(e.pointerId)) return;
        const prev = pts.get(e.pointerId),
          cur = { x: e.clientX, y: e.clientY };
        pts.set(e.pointerId, cur);
        if (Math.abs(cur.x - prev.x) + Math.abs(cur.y - prev.y) > 2) moved = true;
        if (pts.size === 1) {
          st.tx += cur.x - prev.x;
          st.ty += cur.y - prev.y;
          apply();
        } else if (pts.size === 2 && pinch) {
          const p = [...pts.values()],
            d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
          st.tx += (cur.x - prev.x) / 2;
          st.ty += (cur.y - prev.y) / 2;
          zoomAt((p[0].x + p[1].x) / 2, (p[0].y + p[1].y) / 2, (pinch.s * d) / pinch.d);
        }
      };
      const up = e => {
        if (st && swipe && pts.size === 1 && st.s <= 1.01 && e.type === "pointerup") {
          const dx = e.clientX - swipe.x,
            dy = e.clientY - swipe.y;
          swipe = null;
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.2 && st.group.length > 1) {
            pts.clear();
            pinch = null;
            stage.classList.remove("is-dragging");
            go(dx < 0 ? 1 : -1);
            return;
          }
          st.tx = st.fx;
          st.ty = st.fy;
          apply();
        }
        pts.delete(e.pointerId);
        if (pts.size < 2) pinch = null;
        if (!pts.size) {
          stage.classList.remove("is-dragging");
          if (st) settle();
        }
      };
      // clique na imagem dá/tira o zoom; clique fora fecha
      const click = e => {
        if (!st || busy || moved) return;
        if (onImage(e.clientX, e.clientY)) toggleZoom(e.clientX, e.clientY);
        else close();
      };
      const hover = e => {
        if (st && !pts.size) stage.classList.toggle("is-over", onImage(e.clientX, e.clientY));
      };
      const onPrev = e => {
          e.stopPropagation();
          go(-1);
        },
        onNext = e => {
          e.stopPropagation();
          go(1);
        };
      const onKey = e => {
        if (!st) return;
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          close();
        } // não fecha o case junto
        else if (e.key === "Tab") {
          // o foco circula só entre os botões do visualizador
          e.preventDefault();
          e.stopPropagation();
          const btns = [closeBtn, prevBtn, nextBtn].filter(b => !b.disabled && b.offsetParent !== null);
          const k = btns.indexOf(document.activeElement);
          btns[(k + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
        } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          e.stopPropagation();
          go(e.key === "ArrowRight" ? 1 : -1);
        } else if (e.key === "+" || e.key === "=" || e.key === "-") {
          e.stopPropagation();
          zoomAt(innerWidth / 2, innerHeight / 2, st.s * (e.key === "-" ? 1 / 1.25 : 1.25));
        } else e.stopPropagation();
      };
      const onResize = () => {
        if (st && !busy) {
          fit();
          apply();
          vw.classList.remove("is-zoomed");
        }
      };
      // gatilhos: imagens do case (clique, Enter ou Espaço)
      const trigClick = e => {
        const t = e.target.closest("[data-viewer]");
        if (t && !vw.contains(t)) {
          e.preventDefault();
          open(t);
        }
      };
      const trigKey = e => {
        if (st || (e.key !== "Enter" && e.key !== " ")) return;
        const t = e.target.closest?.("[data-viewer]");
        if (t) {
          e.preventDefault();
          open(t);
        }
      };

      stage.addEventListener("wheel", onWheel, { passive: false });
      stage.addEventListener("pointerdown", down);
      stage.addEventListener("pointermove", move);
      stage.addEventListener("pointerup", up);
      stage.addEventListener("pointercancel", up);
      stage.addEventListener("click", click);
      stage.addEventListener("mousemove", hover);
      closeBtn.addEventListener("click", close);
      prevBtn.addEventListener("click", onPrev);
      nextBtn.addEventListener("click", onNext);
      addEventListener("keydown", onKey, true);
      addEventListener("resize", onResize);
      host.addEventListener("click", trigClick);
      host.addEventListener("keydown", trigKey);
      return () => {
        clearTimeout(settleT);
        if (st) st.trigger.style.visibility = "";
        stage.removeEventListener("wheel", onWheel);
        stage.removeEventListener("pointerdown", down);
        stage.removeEventListener("pointermove", move);
        stage.removeEventListener("pointerup", up);
        stage.removeEventListener("pointercancel", up);
        stage.removeEventListener("click", click);
        stage.removeEventListener("mousemove", hover);
        closeBtn.removeEventListener("click", close);
        prevBtn.removeEventListener("click", onPrev);
        nextBtn.removeEventListener("click", onNext);
        removeEventListener("keydown", onKey, true);
        removeEventListener("resize", onResize);
        host.removeEventListener("click", trigClick);
        host.removeEventListener("keydown", trigKey);
        mm.revert();
      };
    },
    { scope: ref },
  );
  return (
    <div className="vw" ref={ref} hidden role="dialog" aria-modal="true" aria-describedby="vw-cap">
      <div className="vw-backdrop" />
      <div className="vw-stage">
        <img className="vw-img" alt="" draggable="false" />
      </div>
      <div className="vw-ui">
        <div className="vw-pins sg" aria-hidden="true" />
        <button type="button" className="vw-btn vw-close" aria-label={L.close}>
          {VW_ICON(<path d="M18 6 6 18M6 6l12 12" />)}
        </button>
        <button type="button" className="vw-btn vw-nav vw-prev" aria-label={L.prev}>
          {VW_ICON(<path d="m15 18-6-6 6-6" />)}
        </button>
        <button type="button" className="vw-btn vw-nav vw-next" aria-label={L.next}>
          {VW_ICON(<path d="m9 18 6-6-6-6" />)}
        </button>
        <div className="vw-cap" id="vw-cap" aria-live="polite" />
        <p className="vw-count" aria-live="polite" />
      </div>
    </div>
  );
}
