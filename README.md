# Skyrock Studio

Sitio web oficial de **Skyrock Studio** — Estudio de mezcla, postproducción de audio y video podcast en Bogotá.

## Tecnología

Sitio estático en HTML/CSS/JS puro. No requiere build ni dependencias.

## Publicación en Vercel

El sitio se publica en **Vercel**, conectado a este repositorio:

- Cada push a la rama `main` se publica solo en `https://sky-rock.co` (1-2 minutos).
- Dirección de Vercel del proyecto: `https://sky-website-xyz.vercel.app`.
- El estado de cada publicación aparece en el commit de GitHub (check "Vercel").

Para cambiar algo: editar los archivos, hacer commit y push a `main`. No hace falta subir archivos a mano en GitHub.

## Dominio

`sky-rock.co` usa los servidores de nombres (DNS) de Vercel; el dominio se administra en el panel de Vercel → **Settings → Domains**. El archivo `CNAME` viene de la época de GitHub Pages; Vercel no lo usa.

## ZIP del sitio (manual)

El workflow `.github/workflows/build.yml` arma `skyrock-site.zip` y lo publica como release `latest`. Solo corre a mano: **Actions → Build & Release ZIP → Run workflow**.

## Contacto

- Email: skyrock_co@gmail.com
- WhatsApp: +57 312 582 8428
- Dirección: Cr 53 #104B - 35 of 709, Bogotá, Colombia
