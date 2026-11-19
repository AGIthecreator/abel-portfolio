# SEO Operations — AGI TheCreator

Manual operativo de SEO, imágenes, buscadores e IA. Actualizado en la fase 2 (2026-03).  
Entrada única: este documento. Fichas de imagen: `docs/seo/images/`.

---

## 1. Estado actual

**Hecho (fase 1 + 2)**

- Metadatos por URL (title template, description, canonical absoluto, OG/Twitter).
- `html lang="es"`, `metadataBase`, `max-image-preview: large`.
- JSON-LD coherente: `WebSite` + `Organization` + `Person` (Abel González Iglesias) con `@id`.
- Servicios con `Service` + `WebPage` + `primaryImageOfPage` (heroes).
- Artículos con `Article` + migas visibles + `BreadcrumbList`.
- FAQs en HTML SSR (acordiones sin vaciar el DOM).
- Sin `FAQPage` schema (decisión de proyecto).
- Sitemap con URLs canónicas + imágenes representativas.
- Robots: permite `/`, bloquea `/api/`, declara sitemap, permite `OAI-SearchBot`.
- Instagram en `sameAs` y enlace en footer.
- IndexNow: helper + script CLI (opcional, sin romper build).
- Inventario de imágenes: `npm run seo:images`.
- Plantilla editorial de imágenes: `docs/seo/images/_TEMPLATE.md`.

**No verificado aún (requiere propietario)**

- Indexación real en Google/Bing.
- IndexNow con clave publicada.
- Google Business Profile.
- Créditos IPTC rellenados (catálogo vacío a propósito).
- Política explícita sobre `GPTBot` (entrenamiento).

---

## 2. Arquitectura de URLs e intenciones

| URL | Intención principal | Rol |
|---|---|---|
| `/` | Entidad AGI + oferta general | Marca y distribución |
| `/desarrollo-web` | Desarrollo/diseño web para negocios | Comercial |
| `/automatizacion-de-procesos` | Automatizar procesos / integraciones | Comercial |
| `/desarrollo-web-valladolid` | Local Valladolid + remoto España | Local + comercial |
| `/precios` | Cuánto cuesta / referencias | Comercial |
| `/presupuesto` | Configurar alcance | Conversión |
| `/recursos` | Hub de aprendizaje | Editorial |
| `/recursos/articulos/*` | Problema / comparación / decisión | Editorial → servicio |
| `/herramientas/calculadora-tiempo` | Cuantificar tiempo repetitivo | Herramienta |
| `/laboratorio` | Demostrar automatización | Producto/demo |
| `/como-trabajamos` | Proceso y confianza | Soporte comercial |
| `/contacto` | Contacto directo | Conversión |
| `/legal` `/privacy` `/cookies` | Cumplimiento | Noindex no; prioridad baja |

No crear páginas por cada ciudad o keyword. Una URL = una función.

---

## 3. Keywords y clusters (hipótesis)

**Sin volúmenes verificados** (no hay herramienta de keyword volume conectada). Agrupación por intención y SERP típica.

### Comercial → ya cubierto

- Desarrollo web / páginas web para negocios → `/desarrollo-web`
- Automatización de procesos / formularios / reservas → `/automatizacion-de-procesos`
- Precios web / cuánto cuesta → `/precios` + `/presupuesto`
- Desarrollador web Valladolid → `/desarrollo-web-valladolid`

### Problema → parcialmente cubierto

- Tareas repetitivas / ¿merece automatizar? → artículo + calculadora + servicio
- Copiar datos entre herramientas / WhatsApp para todo → ampliar con ejemplos reales del estudio (falta material del propietario)
- Conectar formulario a base de datos → candidato a artículo futuro

### Comparación → cubierto en artículos

- Web a medida vs herramienta → artículo existente
- Rediseño vs mejora → artículo existente
- WordPress vs a medida → **no forzar** página; puede ser ampliación del artículo de herramienta si hay criterio propio

### Aprendizaje → plan editorial (sección 15)

### Local

- Mantener una sola página Valladolid con señales auténticas (trato, presencial opcional, mismos precios).
- No crear “desarrollo web Palencia/Segovia/…” sin demanda y contenido real.

### No perseguir

- Keywords genéricas ultra competitivas sin diferenciación (“diseño web”, “programador”).
- Granjas de FAQs / keywords en meta.
- `llms.txt` como truco de ranking (Google: no hace falta markup especial para AI Overviews).

---

## 4–8. SEO de imágenes

### Principios (Google Search Central)

Fuentes: [Image SEO](https://developers.google.com/search/docs/appearance/google-images), [Image sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps), [Image license metadata](https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata).

1. Imágenes en HTML (`<img>` / Next `Image`), no solo CSS background si son informativas.
2. Alt descriptivo y fiel; vacío si decorativa.
3. Nombre de archivo corto y descriptivo (futuras).
4. Contexto textual cercano.
5. Formatos soportados: WebP, AVIF, JPEG, PNG, SVG, GIF, BMP.
6. OG / `primaryImageOfPage` / `Article.image` para imagen preferida de página.
7. IPTC o structured data para créditos/licencia **solo con datos reales**.
8. Sitemap de imágenes: ya embebido en `sitemap.ts` para heroes/artículos clave.

### Convención de nombres (futuras)

```
minusculas-con-guiones.webp
desarrollo-web-negocio-escritorio.webp
automatizacion-gestion-solicitudes.webp
```

Evitar: `IMG_001.PNG`, `final-v2`, keyword stuffing, espacios, mayúsculas innecesarias.

### Alt

| Tipo | Alt |
|---|---|
| Informativa / hero de servicio | Describe lo que se ve, en contexto de la página |
| Captura de UI | Qué pantalla/función se muestra |
| Logo de marca | Nombre de marca (navbar/footer) |
| Mascota / atmósfera | `alt=""` si es decorativa |
| Avatar sin valor informativo | `alt=""` |

### IPTC / créditos

- Helper: `src/lib/seo/image-credits.ts` → `buildImageObject()` usado en artículos.
- Catálogo vacío hasta tener derechos verificados.
- Ficha editorial: `docs/seo/images/_TEMPLATE.md`.
- No inventar fotógrafo, licencia, GPS ni “Licensable” sin Web Statement of Rights real.

### Inventario

```bash
npm run seo:images
npm run seo:images:json
```

Hallazgos frecuentes (fase 2):

- Muchos PNG fuente >1–4 MB en `public/` (origen de WebP); no referenciados en runtime → candidatos a archivar fuera de `public/` cuando se confirme.
- `DesarrolloHero.webp` ~1.1 MB: candidato a recompresión cuidadosa sin tocar diseño.
- `testimonio*.PNG` + componente `EvidenceTestimonials.tsx`: **no usado en rutas**; contiene nombres/citas que no deben publicarse como clientes reales sin verificación. No activar hasta tener testimonios reales.

### OG

- Preferir imagen representativa de la página (ya en servicios, artículos, calculadora, recursos).
- Evitar logo genérico como única OG de todo el sitio (home puede seguir con `og-image.png`).
- Ideal ~1200×630, sin ratio extremo.

---

## 9. Datos estructurados

| Tipo | Dónde | Notas |
|---|---|---|
| WebSite + Organization + Person | Home | `@id` estables; `sameAs` Instagram |
| Service + WebPage | Servicios | `provider` → Organization |
| Offer / ItemList | Precios | seller → Organization `@id` |
| Article | Artículos | autor Person, editor Organization |
| BreadcrumbList | Solo con migas visibles | Artículos |
| ContactPage | Contacto | |
| FAQPage | **No usar** | FAQ en HTML sí |

Validar tras cambios: Rich Results Test / Schema Markup Validator.  
Coherencia: lo marcado debe coincidir con lo visible.

---

## 10. Google Search Console

### Alta (propietario)

1. Propiedad de **prefijo de dominio** `agithecreator.com` (ideal) o URL-prefix `https://agithecreator.com`.
2. Verificar (DNS TXT, HTML file, o meta — según hosting).
3. Enviar sitemap: `https://agithecreator.com/sitemap.xml`.
4. Inspeccionar URLs clave: `/`, servicios, 3 artículos, calculadora.
5. Pedir indexación solo de URLs nuevas/críticas (no spam de solicitudes).

### Qué mirar cada mes

- Consultas con impresiones y CTR bajo → mejorar title/description.
- Posiciones ~5–20 → candidatos a mejorar contenido/enlaces internos.
- Páginas indexadas vs enviadas.
- Experiencia (CWV) si hay datos.
- Aspecto de búsqueda / mejoras de imagen.

### Evitar

- Cambiar titles cada semana.
- Crear páginas solo para “cubrir” una query.
- Solicitar indexación de URLs `noindex` o privadas.

---

## 11. Bing Webmaster Tools

1. Alta en [Bing Webmaster](https://www.bing.com/webmasters).
2. Verificar (a menudo se puede importar desde GSC).
3. Enviar el mismo sitemap.
4. Activar IndexNow (sección 12).
5. Revisar crawl, indexación, SEO reports, backlinks.
6. Si aparece **AI Performance** (preview): citas en Copilot / resúmenes IA — útil para ver qué URLs se citan ([anuncio Bing](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/)).

Guías: [Bing Webmaster Guidelines](https://www2.bing.com/webmasters/help/Webmaster-Guidelines-30fba23a).

---

## 12. IndexNow

**Estado código:** listo, no activo sin clave.

```bash
# Tras publicar clave en public/{KEY}.txt y definir env:
npm run seo:indexnow
npm run seo:indexnow -- /recursos/articulos/que-tareas-automatizar
```

Pasos del propietario:

1. Generar clave (Bing Webmaster → IndexNow, o generador local: 8–128 chars `a-zA-Z0-9-`).
2. Crear `public/{clave}.txt` con **solo** la clave.
3. Desplegar.
4. Comprobar en navegador: `https://agithecreator.com/{clave}.txt`.
5. Definir `INDEXNOW_KEY` en entorno local/CI (no commitear la clave).
6. Notificar tras publicar o actualizar URLs canónicas.
7. Códigos: `200` OK; `202` pendiente de verificar clave; `4xx` revisar clave/host.

Participantes (vía endpoint global / protocolo): Bing, Yandex, Seznam, Naver, Yep, Amazonbot, etc.  
Fuente: [indexnow.org/documentation](https://www.indexnow.org/documentation), [FAQ](https://www.indexnow.org/faq).

**No es** garantía de indexación ni sustituto de GSC/BWT.

---

## 13. SEO local y Google Business Profile

### Situación web

- Página local: `/desarrollo-web-valladolid`.
- Organization con `PostalAddress` (localidad Valladolid, **sin calle**).
- No usar `LocalBusiness` sin sede verificable.

### ¿GBP elegible?

Según [guidelines GBP](https://support.google.com/business/answer/3038177) y [service areas](https://support.google.com/business/answer/9157481):

- Si **no** atiendes clientes en una dirección con escaparate/señalética permanente, el modelo típico es **negocio de área de servicio**.
- Se puede **ocultar la dirección** al público y definir áreas de servicio (p. ej. Valladolid y municipios reales donde trabajes; límite práctico ~2 h de desplazamiento según Google).
- Para verificar puede hacer falta dirección real / vídeo / documentos — **no uses oficina virtual** ni coworking sin cumplir requisitos.
- Categorías a valorar solo tras confirmar en el selector de Google (ej. orientativas: “Diseñador de sitios web”, “Empresa de desarrollo de software”) — verificar en el producto, no inventar.

### Guía práctica (cuando confirmes)

1. Decidir: área de servicio vs híbrido.
2. Preparar: nombre comercial exacto, web, teléfono, email, descripción corta real, fotos reales (trabajo/portátil/proyectos — no fake oficina).
3. Crear perfil → ocultar dirección si aplica → áreas de servicio honestas.
4. No comprar reseñas. No keywords en el nombre del negocio.
5. Enlazar el perfil desde la web solo cuando exista y esté verificado.
6. Mantener coherencia NAP (nombre, zona, teléfono) con la web.

---

## 14. Backlinks y autoridad (top oportunidades)

Priorizar **10** frente a directorios basura. No comprar enlaces ni PBNs.

| # | Oportunidad | URL / tipo | Valor | Notas |
|---|---|---|---|---|
| 1 | Malt (perfil freelance) | malt.es | Lead + mención | Perfil profesional; enlace suele sponsored/nofollow — valor de marca |
| 2 | Domestiko Valladolid | domestiko.com | Local | Directorio local gratuito; perfil completo |
| 3 | LinkedIn Company + Abel | linkedin.com | Entidad | Alinear naming con web; enlace a agithecreator.com |
| 4 | Instagram (ya enlazado) | instagram.com/agithecreator | Marca | Bio + link en bio a home o /presupuesto |
| 5 | Guest / colaboración con Rollan Studio | rollanstudio.com | Editorial | Ya hay relación; posible mención cruzada natural |
| 6 | Comunidades locales (Valladolid emprendedores / coworkings) | local | PR | Charlas o posts útiles, no spam |
| 7 | Publicar herramientas gratis en la web | /herramientas/* | Atraer enlaces naturales | Calculadora ya existe |
| 8 | GitHub org/user con README → web | github.com | Tech | Si hay repos públicos reales |
| 9 | Directorios tech serios (FreelanceConnect / similares) | freelanceconnect.es | Opcional | Evaluar spam score; un perfil bien hecho |
| 10 | Medios locales / entrevistas (El Norte, blogs tech CyL) | PR | Autoridad | Solo con historia real (proyecto, herramienta, criterio) |

**Evitar:** directorios masivos, comentarios spam, intercambio industrial, reseñas falsas.

Textos base para perfiles (adaptar, no copiar idéntico en todos):

> AGI TheCreator es el estudio de Abel González Iglesias en Valladolid. Desarrollo páginas web, automatizaciones e integraciones para negocios de toda España. Trato directo con quien construye el proyecto.  
> Web: https://agithecreator.com

---

## 15. Contenido editorial (plan)

### Mejoras ya aplicadas en existentes

- Enlace calculadora ↔ automatización ↔ artículo “qué tareas automatizar”.

### 5 artículos con potencial comercial (no escritos aún)

1. Cuánto cuesta una web para un negocio pequeño (transparencia + enlace precios; sin inventar casos).
2. Cómo saber si tu web actual basta o hay que reconstruirla (puente a rediseño + desarrollo).
3. De formulario a base de datos: cuándo basta un zapier/n8n y cuándo no.
4. Reservas y avisos sin vivir en WhatsApp.
5. Qué incluye (y qué no) un proyecto web con AGI — proceso + alcance.

### 5 ideas prácticas

1. Checklist de una web profesional para un negocio local.
2. Cómo describir un proceso antes de automatizarlo.
3. Errores al elegir plantilla / builder.
4. Qué datos conviene no tener solo en el móvil.
5. Cómo preparar material para un presupuesto sin perder una semana.

### 5 ideas con experiencia/proyecto (requieren material real tuyo)

1. Post-mortem anónimo de un flujo automatizado.
2. Capturas de un panel interno (con permiso).
3. Antes/después de claridad en una home (sin inventar métricas).
4. Cómo se decide alcance en el diagnóstico.
5. Lecciones de mantenimiento real.

### 3 locales (si hay sustancia)

1. Cómo trabajo con negocios de Valladolid (presencial vs remoto) — ampliar página local.
2. Colaboración diseño (Rollan) + desarrollo (AGI) — historia real.
3. Señales locales auténticas (barrios/sectores que conozcas) — solo si son verdad.

### 3 herramientas gratis (prioridad)

1. **Calculadora tiempo** (ya existe) — potenciar SEO y enlaces.
2. **Checklist “¿automatizar o no?”** (client-side, sin API) — alta prioridad.
3. **Estimador orientativo de alcance web** (sin sustituir `/presupuesto`) — solo si no canibaliza.

---

## 16. Instagram

- Perfil = misma entidad que la web (nombre, tono, Valladolid/España).
- Bio: qué haces + para quién + CTA + link a web (`/` o `/presupuesto`).
- Temas alineados: webs, automatización, sistemas, criterio técnico, proyectos reales.
- Creatividades con texto legible; alt text en cada post.
- Hashtags pocos y relevantes (`#DesarrolloWeb`, `#Valladolid`, etc.) — no 30 genéricos.
- No copiar artículos enteros a carrusel; adaptar 1 idea / 1 gancho.
- Highlights: Servicios, Proceso, Precios, Recursos.
- Sin obligación de aparecer en cámara: demos de pantalla, diagramas, tipografía de marca.

---

## 17. Herramientas gratuitas (top 3)

| Prioridad | Idea | Por qué | Riesgo |
|---|---|---|---|
| 1 | Checklist “¿Merece automatizar?” | Intención problema + lead a servicio | Bajo |
| 2 | Mejoras SEO/contenido a la calculadora actual | Ya indexable | Bajo |
| 3 | “Mapa de datos del negocio” (qué vive en Excel/WhatsApp/email) | Diagnóstico sin API | Medio (UX) |

No clonar page-speed testers, generadores de lorem, ni tools con API de pago.

---

## 18. Rastreo, indexación e IA

| Sistema | Política actual |
|---|---|
| Googlebot | Permitido (`*`) |
| Bingbot | Permitido |
| OAI-SearchBot (ChatGPT Search) | Permitido explícito |
| GPTBot (entrenamiento OpenAI) | No restringido aún — **decisión del propietario** |
| Otros | Por defecto permiten vía `*` excepto `/api/` |

Fuentes crawlers OpenAI: [developers.openai.com bots](https://developers.openai.com/api/docs/bots).

**AI Overviews / AI Mode (Google):** no hay truco de archivo; contenido útil, rastreable, original, con experiencia. Fuente: [AI features](https://developers.google.com/search/docs/appearance/ai-features), [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

**Bing Copilot / grounding:** mismas bases + IndexNow + guidelines Bing; evitar `noarchive`/`nocache` en contenido que quieras citar.

---

## 19. Acciones pendientes del propietario

1. Verificar GSC + enviar sitemap.
2. Verificar Bing Webmaster (+ importar GSC si aplica).
3. Generar y publicar clave IndexNow + `INDEXNOW_KEY` + `npm run seo:indexnow`.
4. Confirmar Instagram live y bio/link.
5. Decidir política GPTBot (entrenar sí/no).
6. Evaluar elegibilidad GBP (área de servicio) y crear solo si cumples guidelines.
7. Revisar/eliminar o sustituir testimonios ficticios en `EvidenceTestimonials.tsx` antes de usarlos.
8. Aportar fechas reales de artículos → `datePublished` / `dateModified`.
9. Rellenar créditos de imágenes propias en fichas + `image-credits.ts` si procede.
10. Archivar PNG fuente enormes fuera de `public/` cuando confirmes que no se sirven.
11. Elegir 1–2 directorios (Malt/Domestiko) y publicar perfil real.
12. Autorizar el siguiente artículo comercial a escribir con tu criterio.

---

## 20. Calendario de mantenimiento

| Ritmo | Acción |
|---|---|
| Tras cada deploy de contenido | Sitemap ok; IndexNow de URLs tocadas |
| Mensual | GSC: queries, CTR, páginas; Bing: crawl/AI si hay datos |
| Trimestral | Revisar 1 servicio + 1 artículo; CWV; inventario imágenes |
| Al crear imagen | Ficha `_TEMPLATE.md` → optimizar → alt → publicar |
| Al ganar un caso real | Documentar (con permiso) antes de inventar marketing |

---

## 21. Fuentes oficiales utilizadas

- https://developers.google.com/search/docs/appearance/google-images
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps
- https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata
- https://developers.google.com/search/docs/appearance/ai-features
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://support.google.com/business/answer/3038177
- https://support.google.com/business/answer/9157481
- https://support.google.com/business/answer/2853879
- https://www.indexnow.org/documentation
- https://www.indexnow.org/faq
- https://www2.bing.com/webmasters/help/Webmaster-Guidelines-30fba23a
- https://www2.bing.com/indexnow/getstarted
- https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/
- https://developers.openai.com/api/docs/bots

---

## 22. Qué no hacer

- Granjas de páginas locales / keyword.
- `meta keywords`, FAQPage inventado, HowTo vacío, SearchAction falso, `llms.txt` como ranking hack.
- Comprar backlinks / PBN / reseñas falsas.
- Inventar clientes, cifras, oficinas, horarios.
- Convertir la web en layout de tarjetas genéricas.
- Cambiar precios, presupuestos, APIs, Laboratorio, cookies.
- Afirmar posiciones o indexación sin datos de Search Console / Bing.
- Keyword stuffing en alt o filenames.
- Bloquear por error CSS/JS necesarios o buscadores legítimos.
