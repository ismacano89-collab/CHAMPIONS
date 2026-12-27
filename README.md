# UCL Manager

Simulador de la UEFA Champions League en una sola página: ceremonia de sorteo por bombos, fase de liga de 36 equipos, playoffs y eliminatorias, clasificación con desempates UEFA, goleadores, asistencias, MVP, Balón de Oro, calculadora de opciones, palmarés con coeficiente, modo TV y póster del campeón.

## Cómo se usa

Abre `index.html` en el navegador o sirve la carpeta con cualquier servidor estático. No necesita instalación ni compilación.

La partida se guarda en el navegador y se sincroniza en vivo con Firebase Realtime Database, así que todos los que abren la página ven la misma temporada.

## Salas privadas

Añade `?sala=tu-codigo` a la dirección para jugar una partida separada con tu grupo, por ejemplo `index.html?sala=amigos2026`. Sin ese parámetro se usa la partida principal.

## Seguridad y copias

- Antes de simular todo, importar, vaciar el sorteo o empezar una temporada nueva se guarda una copia automática; el botón **Deshacer** restaura la anterior (se conservan las 10 últimas, en tu navegador).
- **Exportar** descarga la partida en JSON e **Importar** la restaura, con validación del archivo.
- La app inicia sesión anónima en Firebase. Para cerrar la base de datos: activa el acceso **Anónimo** en Authentication y publica las reglas de `database.rules.json` en Realtime Database. Sin ese paso, la base de datos queda pública.

## Archivos

- `index.html` — interfaz, lógica de competición, simulación y sincronización.
- `data.js` — los 36 equipos, bombos y plantillas.
- `database.rules.json` — reglas de seguridad de Firebase.
- `scripts/validate.mjs` — comprobación de datos (equipos, bombos, duplicados).

## Comprobación de datos

```bash
node scripts/validate.mjs
```

Proyecto de aficionado, sin relación con la UEFA. Los escudos se cargan desde un servicio externo de datos deportivos.
