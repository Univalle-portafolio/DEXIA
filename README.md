# Acompañamiento a trayectorias universitarias: adaptación, permanencia y graduación

Página web de orientación y resultados de la Dirección de Desarrollo Estudiantil y Éxito Académico (DEXIA), Vicerrectoría Académica, Universidad del Valle.

La página tiene dos partes:

- **Inicio: ¿quién consulta?** Cuatro perfiles (Estudiantes; Docentes y direcciones de programa; Monitoras y monitores de acompañamiento; Directivas), cada uno con sus herramientas y enlaces.
- **Resultados por actividad.** Avance de las metas de producto y resultados de cada actividad del programa 1.1.3.

## Estructura

```
index.html        Página (diseño, navegación y paneles)
data.js           Contenidos: herramientas, enlaces, metas y resultados por actividad
fonts/            Tipografía Montserrat
img/              Logo de la Universidad del Valle
```

## Actualizar la información cada año

Solo se edita `data.js`:

- `U`: los enlaces (tableros, videos, páginas).
- `groups`: las herramientas de cada perfil.
- `prods`: meta (`m`) y alcanzado (`a`) de cada producto; el porcentaje se calcula solo.
- `inds`: las actividades, con sus cifras clave (`f`) y el texto del panel (`b`).

En `index.html` solo hay que cambiar la vigencia en la línea «Proyecto 00726 · vigencia 2026».

## Publicar en Vercel

1. Suba esta carpeta a un repositorio de GitHub.
2. En vercel.com: **Add New → Project**, importe el repositorio, sin marco de trabajo (*Framework Preset: Other*) ni comando de compilación.
3. Vercel publica la página y la actualiza cada vez que se suben cambios al repositorio.

## Publicar en GitHub Pages

En el repositorio: **Settings → Pages → Deploy from a branch**, rama `main`, carpeta `/ (root)`.

## Insertar en el sitio de la DEXIA

```html
<iframe src="https://SU-DIRECCION-PUBLICADA/"
        style="width:100%; height:1100px; border:0;"
        title="Acompañamiento a trayectorias universitarias: adaptación, permanencia y graduación"
        loading="lazy"></iframe>
```

## Uso local

Abra `index.html` en el navegador; no requiere servidor ni dependencias externas.
