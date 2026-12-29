// Fotos de la portada: pasan solas, salvo si el visitante ha pedido menos movimiento en su equipo
if (!matchMedia("(prefers-reduced-motion:reduce)").matches) document.querySelectorAll(".diapos").forEach((d) => {
  const fotos = d.querySelectorAll("figure");
  let actual = 0;
  setInterval(() => {
    const previa = actual;
    actual = (actual + 1) % fotos.length;
    fotos.forEach((f, i) => { f.className = i === actual ? "visible entra" : i === previa ? "previa" : ""; });
  }, 7000);
});

// Al pasar por un servicio se abre su franja
document.querySelectorAll(".franjas").forEach((u) => {
  const franjas = u.querySelectorAll("li");
  franjas.forEach((li) => ["pointerenter", "focusin"].forEach((e) =>
    li.addEventListener(e, () => franjas.forEach((x) => x.classList.toggle("abierta", x === li)))));
});

// En la página de servicios, el índice y la foto siguen a la lectura
document.querySelectorAll(".detalle").forEach((d) => {
  const enlaces = d.querySelectorAll(".indice a"), fotos = d.querySelectorAll(".panel>div");
  const vigia = new IntersectionObserver((v) => v.forEach((e) => {
    if (e.isIntersecting) enlaces.forEach((a, i) => {
      const es = a.hash === "#" + e.target.id;
      a.classList.toggle("actual", es);
      fotos[i].classList.toggle("visible", es);
    });
  }), { rootMargin: "-30% 0px -60%" });
  d.querySelectorAll("section").forEach((x) => vigia.observe(x));
});
