# Ficha SEO de imagen — AGI TheCreator

Copia este archivo como `docs/seo/images/YYYY-nombre-descriptivo.md` **antes** de generar o subir una imagen nueva. No inventes autorías ni licencias.

## Identificación

- **Nombre de archivo sugerido:** (minúsculas, guiones, descriptivo; ej. `automatizacion-gestion-solicitudes.webp`)
- **Ruta prevista en `public/`:**
- **Estado:** borrador | lista | publicada | descartada
- **Fecha:**

## Uso

- **Página / destino:**
- **Objetivo:** (editorial | OG | decorativa | captura de proyecto | diagrama | marca)
- **Potencial Google Images:** sí | no | dudoso
- **¿Sirve como `og:image`?** sí | no

## Descripción

- **Qué se ve (descripción visual fiel):**
- **Qué debe comunicar:**
- **Texto de contexto que acompañará la imagen en la página:**

## Accesibilidad y SEO on-page

- **Alt (obligatorio si es informativa; vacío si es decorativa):**
- **Caption (solo si aporta en UI):**
- **Title HTML de la imagen:** no usar por sistema; solo si hay UI que lo justifique

## Origen y derechos (solo datos reales)

- **Origen:** fotografía | captura de UI | ilustración original | diagrama | IA | composición
- **Creador:**
- **Crédito al publicar:**
- **Copyright / aviso:**
- **Licencia / Web Statement of Rights (URL):**
- **Página para solicitar licencia (URL):**
- **Digital Source Type IPTC (si IA/síntesis y es verificable):**
  - `trainedAlgorithmicMedia` | `compositeWithTrainedAlgorithmicMedia` | `algorithmicMedia` | `compositeSynthetic` | n/a
- **¿Incluir en `src/lib/seo/image-credits.ts`?** sí | no

## Técnico

- **Formato:** WebP (preferido web) | AVIF | JPEG | PNG | SVG
- **Dimensiones objetivo (px):**
- **Peso orientativo:** hero ≤ 200–300 KB; editorial ≤ 150 KB; icono/logo ≤ 50 KB; OG ≈ 1200×630
- **Lazy load:** sí (fuera de fold) | no (LCP / hero)
- **`sizes` previsto:**

## Checklist antes de publicar

- [ ] Nombre de archivo descriptivo y estable
- [ ] Alt real (o `alt=""` si decorativa)
- [ ] Insertada cerca del texto relevante
- [ ] Optimizada (formato/peso/dimensiones)
- [ ] No es stock genérico sin contexto
- [ ] Créditos rellenados solo si son ciertos
- [ ] Si es OG: relación de aspecto razonable y representativa de la página
- [ ] Inventario: `npm run seo:images`
