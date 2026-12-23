/* ═══════════════════════════════════════════════════════════
   RELOJ-TUNING · dibujo.js
   Dibuja el reloj completo en SVG a partir de un "diseño":
     TVReloj.dibujar(diseño, { mini, t }) → string <svg>…</svg>

   Orden de capas (de atrás hacia delante):
     aura → brillo neón → extras traseros → forma → marcas y detalle
     → cara → manecillas → extras delanteros → brillo de cristal
   Para añadir una forma nueva: agrega una función en FORMAS con el
   mismo id que en catalogo.js.
   ═══════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  const NS = window.TVReloj;
  const buscar = NS.buscar;
  let uid = 0;

  const n1 = (n) => Math.round(n * 10) / 10;
  const polar = (cx, cy, r, g) => {
    const a = (g * Math.PI) / 180;
    return [n1(cx + r * Math.sin(a)), n1(cy - r * Math.cos(a))];
  };
  const estrella = (x, y, s) =>
    `M${x} ${n1(y - s)}Q${x} ${y} ${n1(x + s)} ${y}Q${x} ${y} ${x} ${n1(y + s)}Q${x} ${y} ${n1(x - s)} ${y}Q${x} ${y} ${x} ${n1(y - s)}Z`;

  const ROM = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  const ESTR = [[-.5, -.4, .9], [.3, -.6, .7], [.55, .1, 1], [-.2, .5, .8], [-.6, .2, .6], [.1, .2, .5], [.6, -.35, .6], [-.35, -.7, .6], [.4, .6, .7], [-.7, -.05, .8]];

  /* Ángulos de las manecillas para una hora dada */
  NS.angulos = function (t) {
    const h = t.getHours() % 12, m = t.getMinutes(), s = t.getSeconds() + t.getMilliseconds() / 1000;
    return { h: (h + m / 60) * 30, m: (m + s / 60) * 6, s: s * 6 };
  };

  /* ════════ Piezas comunes ════════ */

  function defs(u, m, e, A) {
    const o = m.o || [1, 1, 1];
    const st = (i, off) => `<stop offset="${off}" stop-color="${m.m[i]}" stop-opacity="${o[i]}"/>`;
    const stops = st(0, 0) + st(1, 0.5) + st(2, 1);
    let s = `<linearGradient id="${u}m" x1=".1" y1="0" x2=".9" y2="1">${stops}</linearGradient>`;
    s += `<linearGradient id="${u}i" x1=".9" y1="1" x2=".1" y2="0">${stops}</linearGradient>`;
    if (e.g) s += `<radialGradient id="${u}d" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="${e.g[0]}"/><stop offset="1" stop-color="${e.g[1]}"/></radialGradient>`;
    s += `<radialGradient id="${u}a" cx=".5" cy=".5" r=".5"><stop offset=".42" stop-color="${A}" stop-opacity=".5"/><stop offset="1" stop-color="${A}" stop-opacity="0"/></radialGradient>`;
    return s;
  }

  function esferaSvg(u, e, cx, cy, r) {
    const C = 2 * Math.PI * (r - 4);
    const rot = `transform="rotate(-90 ${cx} ${cy})"`;
    let s = `<circle cx="${cx}" cy="${cy}" r="${r + 2.5}" fill="#000" opacity=".38"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${e.g ? `url(#${u}d)` : e.bg}" stroke="${e.ring}" stroke-width="2" stroke-opacity=".9"/>`;
    if (e.estrellas) ESTR.forEach(([x, y, k]) => (s += `<circle cx="${n1(cx + x * r)}" cy="${n1(cy + y * r)}" r="${k}" fill="#fff" opacity=".8"/>`));
    // pista de minutos (60 rayitas) y de horas (12 rayas) hechas con círculos punteados
    s += `<circle cx="${cx}" cy="${cy}" r="${r - 4}" fill="none" stroke="${e.ink}" stroke-opacity=".38" stroke-width="2.4" stroke-dasharray=".7 ${n1(C / 60 - 0.7)}" stroke-dashoffset=".35" ${rot}/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${r - 4}" fill="none" stroke="${e.ink}" stroke-opacity=".7" stroke-width="4" stroke-dasharray="1.6 ${n1(C / 12 - 1.6)}" stroke-dashoffset=".8" ${rot}/>`;
    return s;
  }

  function marcasSvg(k, cx, cy, r, ink, ac) {
    if (k === "ninguna") return "";
    let s = "";
    for (let i = 0; i < 12; i++) {
      const g = i * 30, q = i % 3 === 0;
      const [x, y] = polar(cx, cy, r * 0.72, g);
      if (k === "romanos") {
        s += `<text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="${n1(r * (q ? 0.19 : 0.15))}" font-weight="${q ? 700 : 500}" fill="${ink}">${ROM[i]}</text>`;
      } else if (k === "numeros") {
        s += q
          ? `<text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-family="system-ui,Arial,sans-serif" font-size="${n1(r * 0.25)}" font-weight="700" fill="${ink}">${i === 0 ? 12 : i}</text>`
          : `<circle cx="${x}" cy="${y}" r="1.8" fill="${ink}" opacity=".6"/>`;
      } else if (k === "rayas") {
        const [x1, y1] = polar(cx, cy, r * 0.88, g), [x2, y2] = polar(cx, cy, r * (q ? 0.7 : 0.79), g);
        s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="${q ? 3.2 : 1.6}" stroke-linecap="round" opacity="${q ? 0.95 : 0.6}"/>`;
      } else if (k === "puntos") {
        s += `<circle cx="${x}" cy="${y}" r="${q ? 3.3 : 1.9}" fill="${ink}" opacity="${q ? 0.95 : 0.6}"/>`;
      } else if (k === "destellos") {
        s += `<path d="${estrella(x, y, q ? 7 : 4)}" ${ac("f")}/>`;
      }
    }
    return s;
  }

  /* Manecillas: 3 grupos (.rl-h .rl-m .rl-s) que giran con la hora; .rl-x = pieza suelta */
  function manosSvg(k, cx, cy, r, ink, ac, ang) {
    const Lh = r * 0.5, Lm = r * 0.78, Ls = r * 0.86;
    const grupo = (cls, a, inner) => `<g class="${cls}" data-c="${cx} ${cy}" transform="rotate(${n1(a)} ${cx} ${cy})">${inner}</g>`;
    const clasica = (L, w, extra, x0 = cx, y0 = cy) => `<path d="M${x0 - w} ${y0 + 10}L${n1(x0 - w * 0.6)} ${n1(y0 - L + 9)}L${x0} ${n1(y0 - L)}L${n1(x0 + w * 0.6)} ${n1(y0 - L + 9)}L${x0 + w} ${y0 + 10}Z" ${extra}/>`;
    const segundero = `<line x1="${cx}" y1="${cy + 17}" x2="${cx}" y2="${n1(cy - Ls)}" stroke="#ff7ab6" stroke-width="1.4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy + 14}" r="2.6" fill="#ff7ab6"/>`;
    let H = "", M = "", S = segundero;
    switch (k) {
      case "clasicas":
        H = clasica(Lh, 3.5, `fill="${ink}"`);
        M = clasica(Lm, 2.5, ac("f"));
        break;
      case "extraviada":
        H = clasica(Lh, 3.5, `fill="${ink}"`);
        M = "";
        S = `<g class="rl-x" transform="translate(${n1(cx + r * 0.33)} ${n1(cy + r * 0.38)}) rotate(64)"><g class="rl-perdida">${clasica(Lm * 0.8, 2.5, ac("f"), 0, 0)}</g></g>`;
        break;
      case "espada": {
        const hoja = (L, w, extra) => `<path d="M${cx} ${n1(cy - L)}L${n1(cx + w)} ${n1(cy - L * 0.45)}L${n1(cx + w * 0.4)} ${cy + 5}L${n1(cx - w * 0.4)} ${cy + 5}L${n1(cx - w)} ${n1(cy - L * 0.45)}Z" ${extra}/><path d="M${cx - 7} ${cy + 5}H${cx + 7}" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`;
        H = hoja(Lh, 4.8, `fill="${ink}"`);
        M = hoja(Lm, 3.8, ac("f"));
        break;
      }
      case "pluma": {
        const pl = (L, w, fill) => `<path d="M${cx} ${cy + 4}Q${cx - w} ${n1(cy - L * 0.5)} ${cx} ${n1(cy - L)}Q${cx + w} ${n1(cy - L * 0.5)} ${cx} ${cy + 4}Z" ${fill}/><path d="M${cx} ${cy + 8}V${n1(cy - L * 0.9)}" stroke="#0b1424" stroke-opacity=".45" stroke-width="1.1"/>`;
        H = pl(Lh, 8, `fill="#ffd166"`);
        M = pl(Lm, 7, ac("f"));
        break;
      }
      case "flecha": {
        const fl = (L, w, col) => `<line x1="${cx}" y1="${cy + 9}" x2="${cx}" y2="${n1(cy - L + 7)}" stroke-width="${w}" stroke-linecap="round" ${col("s")}/><path d="M${cx} ${n1(cy - L)}L${cx - 5.5} ${n1(cy - L + 12)}L${cx + 5.5} ${n1(cy - L + 12)}Z" ${col("f")}/>`;
        const tinta = (t) => (t === "s" ? `stroke="${ink}"` : `fill="${ink}"`);
        H = fl(Lh, 3.2, tinta);
        M = fl(Lm, 2.4, ac);
        break;
      }
      case "led": {
        const barra = (L, w) => `<line class="rl-led" x1="${cx}" y1="${cy + 6}" x2="${cx}" y2="${n1(cy - L)}" stroke-width="${w + 5}" stroke-linecap="round" opacity=".28"/><line class="rl-led" x1="${cx}" y1="${cy + 6}" x2="${cx}" y2="${n1(cy - L)}" stroke-width="${w}" stroke-linecap="round"/>`;
        H = barra(Lh, 5.4);
        M = barra(Lm, 4);
        break;
      }
      case "luz": {
        const hilo = (L, w) => `<line x1="${cx}" y1="${cy + 6}" x2="${cx}" y2="${n1(cy - L)}" stroke="${ink}" stroke-width="${w}" stroke-linecap="round"/><circle cx="${cx}" cy="${n1(cy - L)}" r="9" ${ac("f")} opacity=".28"/><circle cx="${cx}" cy="${n1(cy - L)}" r="3.6" ${ac("f")}/>`;
        H = hilo(Lh, 2.4);
        M = hilo(Lm, 1.8);
        break;
      }
      case "ninguna":
        S = "";
        break;
    }
    const cap = `<circle cx="${cx}" cy="${cy}" r="6" fill="#ff7ab6"/><circle cx="${cx}" cy="${cy}" r="2.5" fill="#fff"/>`;
    return (H ? grupo("rl-h", ang.h, H) : "") + (M ? grupo("rl-m", ang.m, M) : "") + (S ? (k === "extraviada" ? S : grupo("rl-s", ang.s, S)) : "") + cap;
  }

  function caraSvg(ojos, boca, a, ink, bgc, ac) {
    const { cx, eyeY: y, eyeDx: dx, mouthY: my } = a;
    const X = [cx - dx, cx + dx];
    const par = (fn) => X.map(fn).join("");
    let s = "";
    switch (ojos) {
      case "puntos": s += par((x) => `<circle class="rl-blink" cx="${x}" cy="${y}" r="4" fill="${ink}"/>`); break;
      case "felices": s += par((x) => `<path d="M${x - 5.5} ${y + 2.5}Q${x} ${y - 6} ${x + 5.5} ${y + 2.5}" fill="none" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>`); break;
      case "brillantes": s += par((x) => `<g class="rl-blink"><circle cx="${x}" cy="${y}" r="7.4" fill="${ink}"/><circle class="rl-pupila" cx="${x}" cy="${y}" r="4.4" fill="${bgc}"/><circle class="rl-pupila" cx="${x + 2}" cy="${y - 2.2}" r="1.9" fill="#fff"/></g>`); break;
      case "sueno": s += par((x) => `<path d="M${x - 5.5} ${y}H${x + 5.5}" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>`) + `<text class="rl-zz" x="${cx + dx + 9}" y="${y - 7}" font-family="system-ui,sans-serif" font-size="12" font-weight="700" ${ac("f")}>z</text>`; break;
      case "uno": s += `<g class="rl-blink"><circle cx="${cx}" cy="${y}" r="10.5" fill="${ink}"/><circle class="rl-pupila" cx="${cx}" cy="${y}" r="6" fill="${bgc}"/><circle class="rl-pupila" cx="${cx + 2.2}" cy="${y - 2.2}" r="2.1" fill="#fff"/></g>`; break;
      case "gato": s += par((x) => `<g class="rl-blink"><ellipse cx="${x}" cy="${y}" rx="4.8" ry="7.2" ${ac("f")}/><ellipse class="rl-pupila" cx="${x}" cy="${y}" rx="1.5" ry="6.2" fill="#0b0b14"/></g>`); break;
    }
    if (s) s = `<g class="rl-ojos">${s}</g>`;
    switch (boca) {
      case "sonrisa": s += `<path d="M${cx - 7.5} ${my}Q${cx} ${my + 8} ${cx + 7.5} ${my}" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`; break;
      case "o": s += `<ellipse cx="${cx}" cy="${my + 1}" rx="3.4" ry="4.3" fill="none" stroke="${ink}" stroke-width="2.4"/>`; break;
      case "gato": s += `<path d="M${cx - 8.5} ${my}Q${cx - 4.2} ${my + 6.5} ${cx} ${my}Q${cx + 4.2} ${my + 6.5} ${cx + 8.5} ${my}" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`; break;
    }
    return s;
  }

  /* Accesorios: devuelve {back, front} */
  function extraSvg(id, a, ac) {
    const { cx, top, hw, sideX, sideY, eyeY, eyeDx, mouthY } = a;
    let back = "", front = "";
    switch (id) {
      case "halo":
        front = `<g class="rl-flota-s"><ellipse cx="${cx}" cy="${top - 9}" rx="${n1(hw * 0.5)}" ry="5.6" fill="none" stroke="#ffd166" stroke-width="3.4"/><ellipse cx="${cx}" cy="${top - 10}" rx="${n1(hw * 0.5)}" ry="5.6" fill="none" stroke="#fff4c4" stroke-opacity=".7" stroke-width="1"/></g>`;
        break;
      case "copa":
        front = `<ellipse cx="${cx}" cy="${top + 2}" rx="${n1(hw * 0.78)}" ry="6" fill="#171926"/><rect x="${n1(cx - hw * 0.46)}" y="${top - 30}" width="${n1(hw * 0.92)}" height="32" rx="4" fill="#1d2032"/><rect x="${n1(cx - hw * 0.46)}" y="${top - 8}" width="${n1(hw * 0.92)}" height="7" ${ac("f")}/><ellipse cx="${cx}" cy="${top - 30}" rx="${n1(hw * 0.46)}" ry="3.6" fill="#2b2f48"/>`;
        break;
      case "gafas":
        front = `<g fill="rgba(255,255,255,.16)" stroke="#161827" stroke-width="2.8"><circle cx="${cx - eyeDx}" cy="${eyeY}" r="11.5"/><circle cx="${cx + eyeDx}" cy="${eyeY}" r="11.5"/></g><path d="M${cx - eyeDx + 11.5} ${eyeY}Q${cx} ${eyeY - 5} ${cx + eyeDx - 11.5} ${eyeY}" fill="none" stroke="#161827" stroke-width="2.8"/><path d="M${cx - eyeDx - 5} ${eyeY - 7}l4-4M${cx + eyeDx - 5} ${eyeY - 7}l4-4" stroke="#fff" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/>`;
        break;
      case "lazo": {
        const x = cx + hw * 0.52, y = top + 10;
        front = `<g transform="rotate(14 ${x} ${y})"><path d="M${x} ${y}L${x - 17} ${y - 10}V${y + 10}Z" ${ac("f")}/><path d="M${x} ${y}L${x + 17} ${y - 10}V${y + 10}Z" ${ac("f")}/><circle cx="${x}" cy="${y}" r="4.6" fill="#fff" opacity=".9"/></g>`;
        break;
      }
      case "antena":
        front = `<g class="rl-antena"><path d="M${cx} ${top + 2}Q${cx - 6} ${top - 12} ${cx + 2} ${top - 24}" fill="none" stroke="#b7bfd2" stroke-width="2.6" stroke-linecap="round"/><circle cx="${cx + 2}" cy="${top - 26}" r="5.4" ${ac("f")}/><circle cx="${cx + 0.5}" cy="${top - 27.5}" r="1.8" fill="#fff" opacity=".8"/></g>`;
        break;
      case "orejas":
        back = `<path d="M${n1(cx - hw * 0.8)} ${top + 24}L${n1(cx - hw * 0.62)} ${top - 14}L${n1(cx - hw * 0.14)} ${top + 6}Z" fill="#2a2d44"/><path d="M${n1(cx - hw * 0.66)} ${top + 16}L${n1(cx - hw * 0.58)} ${top - 5}L${n1(cx - hw * 0.34)} ${top + 7}Z" fill="#ff9ec8"/><path d="M${n1(cx + hw * 0.8)} ${top + 24}L${n1(cx + hw * 0.62)} ${top - 14}L${n1(cx + hw * 0.14)} ${top + 6}Z" fill="#2a2d44"/><path d="M${n1(cx + hw * 0.66)} ${top + 16}L${n1(cx + hw * 0.58)} ${top - 5}L${n1(cx + hw * 0.34)} ${top + 7}Z" fill="#ff9ec8"/>`;
        break;
      case "auriculares": {
        const c = n1((top - 10 - 0.25 * sideY) / 0.75);
        const banda = `M${cx - sideX} ${sideY - 2}C${cx - sideX} ${c} ${cx + sideX} ${c} ${cx + sideX} ${sideY - 2}`;
        const copa = (x) => `<rect x="${x}" y="${sideY - 17}" width="14" height="34" rx="7" ${ac("f")} stroke="#1c1e2c" stroke-width="3"/>`;
        front = `<path d="${banda}" fill="none" stroke="#1c1e2c" stroke-width="6.5" stroke-linecap="round"/><path d="${banda}" fill="none" stroke="#4a5070" stroke-width="2" stroke-linecap="round"/>${copa(cx - sideX - 9)}${copa(cx + sideX - 5)}`;
        break;
      }
      case "bigote":
        front = `<path d="M${cx - 15} ${mouthY - 3}Q${cx - 8} ${mouthY - 12} ${cx} ${mouthY - 4}Q${cx + 8} ${mouthY - 12} ${cx + 15} ${mouthY - 3}Q${cx + 9} ${mouthY + 5} ${cx} ${mouthY - 1}Q${cx - 9} ${mouthY + 5} ${cx - 15} ${mouthY - 3}Z" fill="#2b1d12"/>`;
        break;
      case "corona": {
        const w = n1(hw * 0.7);
        front = `<path d="M${cx - w} ${top + 5}V${top - 15}L${n1(cx - w / 2)} ${top - 4}L${cx} ${top - 20}L${n1(cx + w / 2)} ${top - 4}L${cx + w} ${top - 15}V${top + 5}Z" fill="#ffd166" stroke="#a87414" stroke-width="2" stroke-linejoin="round"/><circle cx="${cx}" cy="${top - 4}" r="3" ${ac("f")}/><circle cx="${n1(cx - w * 0.62)}" cy="${top - 2}" r="2.2" fill="#ff7ab6"/><circle cx="${n1(cx + w * 0.62)}" cy="${top - 2}" r="2.2" fill="#8fd3ff"/>`;
        break;
      }
      case "alas": {
        const ala = (sg, cls) => {
          const ax = cx + sg * (sideX - 8), ay = sideY - 4;
          const pluma = (dx, dy, rx, ry, rot) => `<ellipse cx="${ax + sg * dx}" cy="${ay + dy}" rx="${rx}" ry="${ry}" transform="rotate(${sg * rot} ${ax + sg * dx} ${ay + dy})" fill="#fff" stroke="#c9d6ff" stroke-width="1.2" opacity=".94"/>`;
          return `<g class="rl-ala ${cls}" style="transform-origin:${ax}px ${ay}px;transform-box:view-box">${pluma(30, -20, 30, 9, -38)}${pluma(34, -4, 30, 8.6, -14)}${pluma(30, 12, 26, 8, 14)}</g>`;
        };
        back = ala(-1, "rl-ala-i") + ala(1, "rl-ala-d");
        break;
      }
    }
    return { back, front };
  }

  function auraSvg(id, u, cx, cy, ac) {
    switch (id) {
      case "destello":
        return `<circle class="rl-pulso" cx="${cx}" cy="${cy}" r="98" fill="url(#${u}a)"/>`;
      case "anillos":
        return `<ellipse class="rl-dash" cx="${cx}" cy="${cy}" rx="98" ry="34" fill="none" ${ac("s")} stroke-width="1.6" stroke-dasharray="5 9" opacity=".75" transform="rotate(-22 ${cx} ${cy})"/><ellipse class="rl-dash2" cx="${cx}" cy="${cy}" rx="94" ry="30" fill="none" ${ac("s")} stroke-width="1.2" stroke-dasharray="3 10" opacity=".55" transform="rotate(24 ${cx} ${cy})"/>`;
      case "estrellas":
        return [[-88, -40, 7], [86, -54, 5], [-72, 58, 5], [94, 40, 7], [-4, -98, 6], [-34, 98, 5]]
          .map(([x, y, s], i) => `<path class="rl-tw" style="animation-delay:${n1(i * 0.7)}s" d="${estrella(cx + x, cy + y, s)}" ${ac("f")}/>`).join("");
      case "chispas":
        return [-62, -36, -10, 16, 40, 62, -48, 28]
          .map((x, i) => `<circle class="rl-sube" style="animation-delay:${n1(i * 0.55)}s" cx="${cx + x}" cy="${cy + 66}" r="${i % 3 ? 2 : 3}" ${ac("f")}/>`).join("");
      case "aurora":
        return `<ellipse class="rl-aur" cx="${cx}" cy="${cy - 40}" rx="104" ry="46" fill="url(#${u}a)"/><ellipse class="rl-aur rl-aur2" cx="${cx}" cy="${cy + 46}" rx="98" ry="40" fill="url(#${u}a)"/>`;
      default:
        return "";
    }
  }

  /* Detalles de la esfera: tu dibujo original, escalado al tamaño de la esfera (base 200×200, esfera r=84) */
  const DET = {
    burbujas: `<g class="rl-parp"><circle cx="100" cy="30" r="7" fill="rgba(143,211,255,.25)" stroke="#8fd3ff" stroke-width="1.5"/><circle cx="170" cy="100" r="6" fill="rgba(143,211,255,.25)" stroke="#8fd3ff" stroke-width="1.5"/><circle cx="100" cy="170" r="7" fill="rgba(143,211,255,.25)" stroke="#8fd3ff" stroke-width="1.5"/><circle cx="30" cy="100" r="6" fill="rgba(143,211,255,.25)" stroke="#8fd3ff" stroke-width="1.5"/><circle cx="145" cy="52" r="4" fill="rgba(255,122,182,.3)" stroke="#ff7ab6"/><circle cx="55" cy="148" r="4" fill="rgba(255,122,182,.3)" stroke="#ff7ab6"/></g>`,
    lampara: `<path d="M92 142L108 142L104 156L96 156Z" fill="#ffd166" opacity=".9"/><circle class="rl-parp" cx="100" cy="136" r="6" fill="#fff3b0"/><circle class="rl-pulso" cx="100" cy="136" r="15" fill="rgba(255,209,102,.22)"/>`,
    fuego: `<path class="rl-parp" d="M100 130C109 143 107 157 100 160C93 157 91 143 100 130Z" fill="#ff7ab6"/><path class="rl-parp" d="M100 139C105 147 104 155 100 156C96 155 95 147 100 139Z" fill="#ffd166"/>`,
    lluvia: `<path class="rl-parp" d="M65 55Q68 62 65 65Q62 62 65 55Z" fill="#8fd3ff"/><path class="rl-parp" d="M135 60Q138 67 135 70Q132 67 135 60Z" fill="#8fd3ff"/><path class="rl-parp" d="M72 130Q75 137 72 140Q69 137 72 130Z" fill="#8fd3ff"/>`,
  };
  const detalleSvg = (id, cx, cy, r) =>
    DET[id] ? `<g transform="translate(${cx} ${cy}) scale(${n1(r / 84)}) translate(-100 -100)">${DET[id]}</g>` : "";

  /* ════════ Formas ════════ */
  const FORMAS = {};

  FORMAS.pared = (c) => {
    const cx = 100, cy = 104, R = 76, r = 60;
    const estrellasCaja = c.m.estrellas ? ESTR.map(([x, y, k], i) => { const [px, py] = polar(cx, cy, R - 3.5, i * 36); return `<circle cx="${px}" cy="${py}" r="${k * 0.8}" fill="#fff" opacity=".85"/>`; }).join("") : "";
    return {
      back: `<circle cx="100" cy="17" r="5" fill="#9aa4b8" stroke="#5d667a"/><path d="M100 22V30" stroke="#5d667a" stroke-width="2.4"/>`,
      base: `<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${c.u}m)" stroke="${c.m.m[2]}" stroke-opacity=".7" stroke-width="1.4"/><circle cx="${cx}" cy="${cy}" r="${R - 6}" fill="url(#${c.u}i)" opacity=".9"/>${estrellasCaja}${esferaSvg(c.u, c.e, cx, cy, r)}`,
      round: { cx, cy, r },
      gloss: `<path d="M${cx - 56} ${cy - 30}A60 60 0 0 1 ${cx - 14} ${cy - 62}" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width="5" stroke-linecap="round"/>`,
      a: { cx, top: 28, hw: 58, sideX: 76, sideY: cy, eyeY: 92, eyeDx: 19, mouthY: 118, R },
    };
  };

  FORMAS.bolsillo = (c) => {
    const cx = 100, cy = 118, R = 62, r = 48;
    const cadena = (sg) => `<path d="M${cx + sg * 11} 32C${cx + sg * 32} 18 ${cx + sg * 44} 40 ${cx + sg * 56} 26" fill="none" stroke="#aab4c6" stroke-width="2.6" stroke-dasharray="4 3" stroke-linecap="round"/>`;
    return {
      back: cadena(-1) + cadena(1),
      base: `<circle cx="${cx}" cy="30" r="11" fill="none" stroke="url(#${c.u}m)" stroke-width="5"/><rect x="92" y="38" width="16" height="16" rx="3.5" fill="url(#${c.u}m)" stroke="${c.m.m[2]}" stroke-opacity=".6"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${c.u}m)" stroke="${c.m.m[2]}" stroke-opacity=".7" stroke-width="1.4"/><circle cx="${cx}" cy="${cy}" r="${R - 6}" fill="url(#${c.u}i)" opacity=".9"/>${esferaSvg(c.u, c.e, cx, cy, r)}`,
      round: { cx, cy, r },
      gloss: `<path d="M${cx - 46} ${cy - 22}A48 48 0 0 1 ${cx - 12} ${cy - 47}" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width="4.5" stroke-linecap="round"/>`,
      a: { cx, top: 20, hw: 44, sideX: 62, sideY: cy, eyeY: 104, eyeDx: 16, mouthY: 128, R },
    };
  };

  FORMAS.arena = (c) => {
    const vidrio = "M72 36H128C128 70 106 86 106 100C106 114 128 130 128 164H72C72 130 94 114 94 100C94 86 72 70 72 36Z";
    const mini = c.mini;
    const escala = (v) => (mini ? `transform:scaleY(${v});` : "");
    return {
      back: "",
      base: `<clipPath id="${c.u}c"><path d="${vidrio}"/></clipPath>
        <rect x="57" y="30" width="5" height="140" rx="2.5" fill="url(#${c.u}m)"/><rect x="138" y="30" width="5" height="140" rx="2.5" fill="url(#${c.u}m)"/>
        <g class="rl-arena" style="transform-box:view-box;transform-origin:100px 100px">
          <path d="${vidrio}" fill="rgba(190,225,255,.12)" stroke="#dff1ff" stroke-opacity=".7" stroke-width="2.2"/>
          <g clip-path="url(#${c.u}c)">
            <rect ${c.ac("f", "rl-arena-top")} x="70" y="36" width="60" height="64" opacity=".92" style="${escala(0.55)}transform-box:fill-box;transform-origin:50% 100%"/>
            <rect ${c.ac("f", "rl-arena-bot")} x="70" y="100" width="60" height="64" opacity=".92" style="${escala(0.45)}transform-box:fill-box;transform-origin:50% 100%"/>
            <rect ${c.ac("f", "rl-arena-flujo")} x="99.2" y="100" width="1.6" height="64" opacity="${mini ? 0.8 : 0}"/>
          </g>
        </g>
        <rect x="50" y="21" width="100" height="13" rx="6.5" fill="url(#${c.u}m)" stroke="${c.m.m[2]}" stroke-opacity=".6"/><rect x="50" y="166" width="100" height="13" rx="6.5" fill="url(#${c.u}m)" stroke="${c.m.m[2]}" stroke-opacity=".6"/>`,
      gloss: `<path d="M77 42C77 66 92 80 98 96" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="3" stroke-linecap="round"/>`,
      plate: { x: 82, y: 124, w: 36, h: 36 },
      a: { cx: 100, top: 26, hw: 42, sideX: 52, sideY: 100, eyeY: 135, eyeDx: 13, mouthY: 151, R: 52 },
      inkFijo: "#f5f7ff",
    };
  };

  FORMAS.digital = (c) => {
    const hh = String(c.t.getHours()).padStart(2, "0"), mm = String(c.t.getMinutes()).padStart(2, "0");
    const txt = (attrs) => `<text x="100" y="134" text-anchor="middle" font-family="ui-monospace,Menlo,Consolas,monospace" font-size="38" font-weight="700" ${attrs}>${hh}:${mm}</text>`;
    return {
      back: `<circle cx="62" cy="48" r="5.5" fill="url(#${c.u}m)"/><circle cx="138" cy="48" r="5.5" fill="url(#${c.u}m)"/>`,
      base: `<rect x="26" y="52" width="148" height="104" rx="26" fill="url(#${c.u}m)" stroke="${c.m.m[2]}" stroke-opacity=".7" stroke-width="1.4"/><rect x="32" y="58" width="136" height="92" rx="21" fill="url(#${c.u}i)" opacity=".9"/><rect x="38" y="64" width="124" height="80" rx="15" fill="${c.e.g ? `url(#${c.u}d)` : c.e.bg}" stroke="${c.e.ring}" stroke-opacity=".85" stroke-width="1.8"/>`,
      extra: txt(`fill="none" ${c.ac("s", "rl-glow")} stroke-width="7" stroke-opacity=".22"`) + txt(c.ac("f", "rl-dg")),
      gloss: `<path d="M44 76H110" stroke="#fff" stroke-opacity=".2" stroke-width="5" stroke-linecap="round"/>`,
      a: { cx: 100, top: 52, hw: 60, sideX: 74, sideY: 104, eyeY: 82, eyeDx: 18, mouthY: 96, R: 74 },
      inkFijo: "ACENTO",
    };
  };

  /* ════════ Función principal ════════ */
  NS.dibujar = function (d, o) {
    o = o || {};
    const mini = !!o.mini;
    const u = "rl" + ++uid + "-";
    const m = buscar("caja", d.caja), e = buscar("esfera", d.esfera), col = buscar("color", d.color);
    const A = col.col, arco = !!col.arco;
    const t = o.t || (mini ? new Date(2000, 0, 1, 10, 10, 30) : new Date());
    const ang = NS.angulos(t);
    // atributo de color de acento: fill/stroke; si el acento es arcoíris se le suma la clase animada
    const ac = (k, extra) => {
      const cls = ((extra || "") + (arco ? " rl-ar" + k : "")).trim();
      return `${k === "f" ? "fill" : "stroke"}="${A}"${cls ? ` class="${cls}"` : ""}`;
    };
    const F = (FORMAS[d.forma] || FORMAS.pared)({ u, m, e, A, ac, mini, t });
    const bgc = e.bg || (e.g && e.g[1]) || "#0b1424";
    const ink = F.inkFijo === "ACENTO" ? A : F.inkFijo || e.ink;
    const ex = extraSvg(d.extra, F.a, ac);
    const cls = ["rl-svg", "rl-mov-" + d.mov, mini ? (o.anim ? "" : "rl-static") : "rl-live", arco ? "rl-arco" : ""].join(" ");

    let s = `<svg class="${cls}" viewBox="-16 -16 232 232" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs>${defs(u, m, e, A)}</defs>`;
    s += auraSvg(d.aura, u, 100, 104, ac);
    if (m.glow) s += `<circle class="rl-pulso" cx="100" cy="104" r="${F.a.R + 10}" fill="${m.glow}" fill-opacity=".2"/>`;
    s += ex.back + F.back + F.base;
    if (F.round) s += marcasSvg(d.marcas, F.round.cx, F.round.cy, F.round.r, e.ink, ac) + detalleSvg(d.detalle, F.round.cx, F.round.cy, F.round.r);
    if (F.plate) s += `<rect x="${F.plate.x}" y="${F.plate.y}" width="${F.plate.w}" height="${F.plate.h}" rx="12" fill="#0b0f1c" opacity=".5"/>`;
    s += caraSvg(d.ojos, d.boca, F.a, ink, bgc, ac);
    if (F.round) s += manosSvg(d.manos, F.round.cx, F.round.cy, F.round.r, e.ink, ac, ang);
    s += (F.extra || "") + (F.gloss || "") + ex.front;
    return s + "</svg>";
  };
})();
