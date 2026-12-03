// Verifica articulos.json. Uso: node validar.js
const datos = require("./articulos.json");
const LIBROS = ["Libro I — Parte General", "Libro II — Parte Especial (Contravenciones)", "Libro III — Procedimiento"];
const errores = [];
const vistos = new Set();
for (const a of datos) {
  const id = `Art. ${a.numero}`;
  for (const campo of ["numero", "texto", "libro", "explicacion"])
    if (typeof a[campo] !== "string" || !a[campo].trim()) errores.push(`${id}: falta "${campo}"`);
  if (typeof a.palabras !== "string") errores.push(`${id}: "palabras" debe ser texto`);
  if (!LIBROS.includes(a.libro)) errores.push(`${id}: libro desconocido "${a.libro}"`);
  if (vistos.has(a.numero)) errores.push(`${id}: número repetido`);
  vistos.add(a.numero);
}
if (errores.length) { console.error(errores.join("\n")); process.exit(1); }
const pendientes = datos.filter(a => a.revisar).length;
console.log(`OK: ${datos.length} artículos (${pendientes} marcados para revisar).`);
