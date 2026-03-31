# playwright-mcp-starter

Plantilla mínima para **Playwright** + **Cursor** con el servidor MCP oficial (`@playwright/mcp`). Sirve para probar el flujo “agente inspecciona el navegador → tú afinas el test” sin arrastrar un framework completo.

## Requisitos

- Node 20+
- Cursor (o otro cliente MCP compatible)

## Arranque

```bash
npm install
npx playwright install chromium
npm test
```

## MCP en Cursor

Este repo incluye `.cursor/mcp.json` con el servidor de Playwright. Si prefieres configurarlo a mano: **Cursor → Settings → MCP** y añade:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest"]
    }
  }
}
```

Reinicia o recarga los servidores MCP tras guardar. La primera vez, `npx` puede pedir acceso de red.

## Probar contra tu propia app

```bash
BASE_URL=http://127.0.0.1:3000/ npm test
```

Ajusta la URL (con barra final recomendada si usas rutas relativas en `page.goto('')`).

## Relación con otros repos

- Framework más completo (POM, API, CI): [playwright-automation-framework](https://github.com/ZapataMejia/playwright-automation-framework)
- Artículo en el blog: *MCP de Playwright en Cursor* (sitio [santiagozapata.dev](https://santiagozapata.dev))

## Licencia

MIT (o la que elijas al publicar el repo).
