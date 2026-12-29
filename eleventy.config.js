import fs from "node:fs";

const borrador = !!process.env.BORRADOR;
const datos = JSON.parse(fs.readFileSync("src/_data/despacho.json", "utf8"));

// La ley obliga a publicar estos datos: sin ellos no se genera la versión definitiva.
const obligatorios = {
  telefono: "teléfono", direccion: "domicilio profesional", nif: "NIF", titulo: "título académico", paisTitulo: "país donde se expidió el título", alojamiento: "empresa de alojamiento", proveedorCorreo: "proveedor del correo", transferencias: "transferencias de datos fuera del EEE (escribe ninguna si no las hay)", textosConfirmados: "textosConfirmados (ponlo en true cuando hayas validado lo subrayado y la lista de áreas, incluida la concursal)" };

export default function (cfg) {
  if (!borrador) {
    const faltan = Object.keys(obligatorios).filter((k) => !datos[k]).map((k) => obligatorios[k]);
    const avisos = { foto: "la fotografía" };
    for (const k in avisos) if (!datos[k]) console.warn(`Aviso, falta por rellenar: ${avisos[k]}`);
    if (datos.transferencias && datos.transferencias !== "ninguna" && !datos.transferenciasEn) faltan.push("transferencias en inglés (transferenciasEn)");
    if (faltan.length) throw new Error("Faltan datos en src/_data/despacho.json: " + faltan.join(", "));
  }

  cfg.addPassthroughCopy("src/css");
  cfg.addPassthroughCopy("src/js");
  cfg.addPassthroughCopy("src/fonts");
  if (fs.existsSync("src/img")) cfg.addPassthroughCopy("src/img");

  const hayArticulos = fs.readdirSync("src/articulos").some((f) =>
    f.endsWith(".md") && (borrador || !/^sinPublicar: *true/m.test(fs.readFileSync("src/articulos/" + f, "utf8"))));
  if (!hayArticulos) cfg.ignores.add("src/articulos.njk");

  // Los artículos con "sinPublicar: true" solo salen en la versión de trabajo.
  cfg.addPreprocessor("borradores", "md", (data) => {
    if (data.sinPublicar && !borrador) return false;
  });

  cfg.addCollection("articulos", (api) =>
    api.getFilteredByGlob("src/articulos/*.md").sort((a, b) => b.date - a.date));

  cfg.addFilter("fecha", (d) =>
    new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(d));
  cfg.addFilter("limite", (lista, n) => lista.slice(0, n));
  cfg.addFilter("iso", (d) => d.toISOString().slice(0, 10));

  // Dato que falta: se ve en la versión de trabajo y desaparece en la definitiva.
  cfg.addShortcode("falta", (texto) => (borrador ? `<mark>${texto}</mark>` : ""));

  // Frase que describe cómo trabaja el abogado y que él tiene que validar.
  cfg.addPairedShortcode("confirmar", (texto) => (borrador ? `<span class="confirmar">${texto}</span>` : texto));

  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: "njk", htmlTemplateEngine: "njk" };
}
