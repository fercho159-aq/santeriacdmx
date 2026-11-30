# Cutover del dominio santeriacdmx.com → Vercel

Pasos a seguir **el día que apunten el DNS** del dominio real al proyecto de Vercel.

---

## 1. Verificar que el DNS ya resuelve a Vercel

En la terminal:

```powershell
curl -sI https://santeriacdmx.com/ | Select-String -Pattern "server|x-vercel"
```

Debe aparecer `server: Vercel` o headers `x-vercel-*`. Si no, aún no propagó el DNS — esperar y repetir.

Verificar también que la imagen og está sirviendo desde el dominio real:

```powershell
curl -sI -o $null -w "%{http_code}" https://santeriacdmx.com/images/media/og-image.jpg
```

Debe devolver `200`. Si da `404`, el dominio aún no está conectado al deploy correcto.

---

## 2. Revertir las URLs absolutas de `vercel.app` → dominio real

En `index.html`, cambiar **4 líneas**:

| Antes (actual) | Después (cutover) |
|---|---|
| `<meta property="og:url" content="https://santeriacdmx.vercel.app/">` | `<meta property="og:url" content="https://santeriacdmx.com/">` |
| `<meta property="og:image" content="https://santeriacdmx.vercel.app/images/media/og-image.jpg">` | `<meta property="og:image" content="https://santeriacdmx.com/images/media/og-image.jpg">` |
| `<meta property="og:image:secure_url" content="https://santeriacdmx.vercel.app/images/media/og-image.jpg">` | `<meta property="og:image:secure_url" content="https://santeriacdmx.com/images/media/og-image.jpg">` |
| `<meta name="twitter:image" content="https://santeriacdmx.vercel.app/images/media/og-image.jpg">` | `<meta name="twitter:image" content="https://santeriacdmx.com/images/media/og-image.jpg">` |

### Comando atajo (Git Bash)

```bash
sed -i 's|https://santeriacdmx.vercel.app|https://santeriacdmx.com|g' index.html
git diff index.html   # revisar que solo cambien esas 4 líneas
```

El `<link rel="canonical">`, el JSON-LD de LocalBusiness y el `og:description` **ya apuntan a `santeriacdmx.com`**, no se tocan.

---

## 3. Commit + push

```bash
git add index.html
git commit -m "chore(seo): cutover a santeriacdmx.com como dominio canónico"
git push origin main
```

Vercel redespliega solo. Toma ~1 min.

---

## 4. Purgar caché de los scrapers

Los crawlers de WhatsApp, Facebook, Twitter y LinkedIn cachean las previews **por semanas**. Después del cutover hay que forzar el re-scrape:

### Facebook / Instagram / WhatsApp

1. Abrir [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
2. Pegar `https://santeriacdmx.com/`
3. Click **"Scrape Again"** (hasta que no queden warnings)
4. Repetir con `https://www.santeriacdmx.com/` si también aplica

WhatsApp usa el mismo caché de Facebook, así que esto también arregla WhatsApp.

### Twitter / X

1. Abrir [Twitter Card Validator](https://cards-dev.twitter.com/validator)
2. Pegar `https://santeriacdmx.com/` y previsualizar

### LinkedIn

1. Abrir [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
2. Pegar la URL y click **Inspect**

### Google Search Console (recomendado)

1. Abrir [Google Search Console](https://search.google.com/search-console)
2. Agregar la propiedad `santeriacdmx.com` (verificar por DNS o HTML tag)
3. Submit sitemap si se crea uno
4. Usar **URL Inspection** → **Request Indexing** para `https://santeriacdmx.com/`
5. Validar schema con [Rich Results Test](https://search.google.com/test/rich-results?url=https%3A%2F%2Fsanteriacdmx.com%2F)

---

## 5. Verificaciones finales

Pegar en WhatsApp a ti mismo:

```
https://santeriacdmx.com/
```

Debe aparecer:
- 🖼️ Imagen del trono de Orishas
- **Santería CDMX · Ile Ona Ire**
- *Templo Yoruba en CDMX desde 2010. Babalawos e Olorishas…*

Si sigue saliendo el preview viejo, es caché del cliente de WhatsApp — reinstalar la app o esperar ~24 h.

---

## 6. Qué hacer con el sitio viejo

El sitio corporativo anterior probablemente vive en otro hosting (Hostinger, GoDaddy, etc.). Después del cutover:

- Mantener el hosting viejo al menos **7 días** por si hay que revertir el DNS
- Una vez confirmado que todo funciona en Vercel, se puede dar de baja
- Hacer un backup final del hosting viejo antes de cancelarlo (por si acaso)

---

## Reversión de emergencia

Si algo sale mal:

1. En el panel del registrador de dominios, volver a apuntar el DNS al hosting viejo
2. Esperar propagación (5 min – 48 h según el TTL)
3. Revertir el commit de cutover:
   ```bash
   git revert HEAD
   git push origin main
   ```

---

## Checklist visual

- [ ] `curl` confirma que el DNS llegó a Vercel
- [ ] 4 líneas de `index.html` actualizadas
- [ ] `git diff` revisado (solo esas 4)
- [ ] Commit + push hecho
- [ ] Vercel redeployó OK
- [ ] FB Debugger → Scrape Again (al menos 2 veces)
- [ ] Twitter Card Validator OK
- [ ] WhatsApp muestra la preview nueva al mandárselo a uno mismo
- [ ] Google Search Console reindexado
- [ ] Hosting viejo queda en standby 7 días
