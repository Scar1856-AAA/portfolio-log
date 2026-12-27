const GITHUB_USER = "Scar1856-AAA";

interface FichaProyecto {
  slug: string;
  orden: number;
  titulo: string;
  categoria: string;
  estado: string;
  demo: string;
  repo: string;
  resumen: string;
  impacto: string;
  limites: string;
  casosBorde: string;
}

const proyectos: FichaProyecto[] = [];

for await (const entry of Deno.readDir("./projects")) {
  if (entry.isFile && entry.name.endsWith(".md")) {
    const contenido = await Deno.readTextFile(`./projects/${entry.name}`);
    const extraer = (campo: string) => {
      const match = contenido.match(new RegExp(`^- \\*\\*${campo}:\\*\\*\\s*(.+)$`, "m"));
      return match ? match[1].trim() : "No especificado";
    };
    const tituloMatch = contenido.match(/^#\s+(.+)$/m);

    proyectos.push({
      slug: entry.name.replace(".md", ""),
      orden: Number(extraer("Orden")) || 99,
      titulo: tituloMatch ? tituloMatch[1].trim() : entry.name,
      categoria: extraer("Categoría"),
      estado: extraer("Estado"),
      demo: extraer("Demo"),
      repo: extraer("Repositorio"),
      resumen: extraer("Resumen"),
      impacto: extraer("Impacto y utilidad"),
      limites: extraer("Límites conocidos"),
      casosBorde: extraer("Casos borde probados"),
    });
  }
}

proyectos.sort((a, b) => a.orden - b.orden);

// 1. Índice estructurado JSON (abierto y auditable)
await Deno.writeTextFile(
  "./dist/projects.json",
  JSON.stringify({ actualizado: new Date().toISOString(), autora: "Scarlett Ruiz", proyectos }, null, 2),
);

// 2. Estándar moderno llms.txt (para que agentes de IA y buscadores lean tu perfil con precisión)
const llmsTxt = `# Bitácora Técnica de Scarlett Ruiz (${GITHUB_USER})
> Ingeniería Civil en Computación (UTEM) | Arquitectura Edge, Datos Abiertos y Accesibilidad Sensorial.

## Proyectos Documentados
${proyectos.map((p) => `- **${p.titulo}** (${p.categoria} - ${p.estado}): ${p.resumen} | Límites: ${p.limites} | Demo: ${p.demo} | Repo: ${p.repo}`).join("\n")}
`;
await Deno.writeTextFile("./dist/llms.txt", llmsTxt);

// 3. Interfaz HTML accesible, simple, práctica y sensorialmente amigable
const tarjetasHtml = proyectos.map((p) => `
  <article class="card" data-categoria="${p.categoria.toLowerCase()}">
    <div class="meta">
      <span class="tag">${p.categoria}</span>
      <span class="estado">${p.estado}</span>
    </div>
    <h2>${p.titulo}</h2>
    <p class="resumen">${p.resumen}</p>
    <p class="impacto"><strong>Para qué sirve:</strong> ${p.impacto}</p>
    <details class="auditoria">
      <summary>Ver auditoría técnica: Límites conocidos y casos borde</summary>
      <div class="detalles-contenido">
        <p><strong>Supuestos y límites:</strong> ${p.limites}</p>
        <p><strong>Pruebas y resiliencia:</strong> ${p.casosBorde}</p>
      </div>
    </details>
    <div class="links">
      ${p.demo !== "No especificado" && p.demo !== "N/A" ? `<a class="btn" href="${p.demo}" target="_blank" rel="noopener">Abrir Demo en Vivo</a>` : ""}
      ${p.repo !== "No especificado" && p.repo !== "N/A" ? `<a class="btn-sec" href="${p.repo}" target="_blank" rel="noopener">Ver Código / Documentación</a>` : ""}
    </div>
  </article>
`).join("");

const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Bitácora de Proyectos | Scarlett Ruiz</title>
  <style>
    :root {
      --bg: #12161f; --card: #1a202c; --border: #2d3748;
      --text: #e2e8f0; --muted: #a0aec0; --accent: #63b3ed; --ok: #68d391;
      --font-size: 16px;
    }
    body.modo-claro {
      --bg: #f8fafc; --card: #ffffff; --border: #cbd5e1;
      --text: #1e293b; --muted: #475569; --accent: #0369a1; --ok: #15803d;
    }
    body.lectura-amplia { --font-size: 18px; letter-spacing: 0.02em; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: var(--font-size);
      background: var(--bg); color: var(--text);
      line-height: 1.7; padding: 2rem 1rem;
    }
    main { max-width: 820px; margin: 0 auto; }
    header { border-bottom: 1px solid var(--border); padding-bottom: 1.25rem; margin-bottom: 1.5rem; }
    h1 { font-size: 1.65rem; margin-bottom: 0.35rem; }
    .sub { color: var(--muted); font-size: 0.95rem; }
    .controles {
      display: flex; flex-wrap: wrap; gap: 0.5rem; margin: 1.25rem 0;
      padding: 0.75rem; background: var(--card); border: 1px solid var(--border); border-radius: 8px;
    }
    button {
      background: transparent; color: var(--text); border: 1px solid var(--border);
      padding: 0.4rem 0.8rem; border-radius: 6px; cursor: pointer; font-size: 0.85rem;
    }
    button:hover, button[aria-pressed="true"] { border-color: var(--accent); color: var(--accent); font-weight: 600; }
    .grid { display: grid; gap: 1.25rem; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 10px; padding: 1.5rem; }
    .meta { display: flex; justify-content: space-between; font-size: 0.8rem; color: var(--muted); margin-bottom: 0.5rem; }
    .estado { color: var(--ok); font-weight: 600; }
    h2 { font-size: 1.25rem; color: var(--accent); margin-bottom: 0.5rem; }
    .impacto { margin-top: 0.6rem; font-size: 0.95rem; }
    details.auditoria {
      margin-top: 1rem; padding: 0.75rem; border: 1px solid var(--border);
      border-radius: 6px; font-size: 0.9rem; color: var(--muted);
    }
    details.auditoria summary { cursor: pointer; font-weight: 600; color: var(--text); }
    .detalles-contenido { margin-top: 0.65rem; display: grid; gap: 0.4rem; }
    .links { margin-top: 1.1rem; display: flex; flex-wrap: wrap; gap: 0.75rem; }
    .btn, .btn-sec {
      padding: 0.45rem 0.9rem; border-radius: 6px; text-decoration: none; font-size: 0.9rem; font-weight: 500;
    }
    .btn { background: var(--accent); color: #0f172a; }
    .btn-sec { border: 1px solid var(--border); color: var(--accent); }
    footer { margin-top: 2.5rem; text-align: center; font-size: 0.85rem; color: var(--muted); }
    footer a { color: var(--accent); text-decoration: none; }
  </style>
</head>
<body>
  <main>
    <header>
      <h1>Bitácora de Proyectos, Prototipos e Informes</h1>
      <p class="sub">Scarlett Ruiz • Ingeniería Civil en Computación (UTEM) • Datos Abiertos, Sostenibilidad y Arquitectura Ligera</p>
      <div class="controles" role="region" aria-label="Controles de accesibilidad y filtro">
        <button onclick="document.body.classList.toggle('modo-claro')">Cambiar contraste (Oscuro / Claro)</button>
        <button onclick="document.body.classList.toggle('lectura-amplia')">Texto amplio (Lectura descansada)</button>
        <button onclick="filtrar('todos')" aria-pressed="true">Todos</button>
        <button onclick="filtrar('datos')">Ciencia y Datos</button>
        <button onclick="filtrar('universidad')">Universidad</button>
        <button onclick="filtrar('auditoría')">Auditoría</button>
      </div>
    </header>
    <section class="grid" id="lista">${tarjetasHtml}</section>
    <footer>
      Sin rastreadores • Cero servidores activos •
      <a href="./projects.json">Datos abiertos (JSON)</a> •
      <a href="./llms.txt">Índice para IA (llms.txt)</a>
    </footer>
  </main>
  <script>
    function filtrar(cat) {
      document.querySelectorAll('.controles button[onclick^="filtrar"]').forEach(b => b.setAttribute('aria-pressed', 'false'));
      event.target.setAttribute('aria-pressed', 'true');
      document.querySelectorAll('.card').forEach(c => {
        c.style.display = (cat === 'todos' || c.dataset.categoria.includes(cat)) ? 'block' : 'none';
      });
    }
  </script>
</body>
</html>`;

await Deno.writeTextFile("./dist/index.html", html);
console.log("¡Vitrina accesible generada con éxito!");
