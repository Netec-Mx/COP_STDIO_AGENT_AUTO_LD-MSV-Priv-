# Práctica 3. Integración con una interfaz visual HTML

**Módulo 3. Integración de flujos con interfaces HTML y visualización dinámica de datos de SharePoint**

## Objetivo de la práctica:

Al finalizar la práctica, serás capaz de:

- Configurar la conexión de la interfaz HTML con la lista compartida mediante acceso seguro.
- Consultar y visualizar dinámicamente los datos y los resultados documentales del caso.
- Contrastar los datos visualizados con la lista y comprobar el acceso autorizado.

**Objetivo del temario:** Completar la integración del caso mediante una visualización dinámica y autorizada de los datos compartidos, comprobando su correspondencia con los resultados almacenados.

**Descripción:** La coordinación de Nexa necesita ver en un tablero las solicitudes del caso, incluidas las escaladas a Jira y las procesadas por OCR. Configurarás la interfaz HTML preconfigurada del repositorio para que lea la lista compartida mediante Microsoft Graph con inicio de sesión delegado (MSAL), el mecanismo de acceso seguro habilitado por el administrador. Comprobarás que los datos visualizados coinciden con la lista y que solo una cuenta autorizada puede consultarlos.

## Objetivo Visual

Actividades de la práctica y su duración:

```mermaid
flowchart LR
    I(["Inicio"])
    I --> T1["Tarea 1<br/>Preparar la interfaz preconfigurada<br/>⏱️ 10 min"]
    T1 --> T2["Tarea 2<br/>Iniciar la interfaz y autenticarse<br/>⏱️ 10 min"]
    T2 --> T3["Tarea 3<br/>Visualizar dinámicamente los datos del caso<br/>⏱️ 15 min"]
    T3 --> T4["Tarea 4<br/>Contrastar con la lista y comprobar la actualización<br/>⏱️ 15 min"]
    T4 --> T5["Tarea 5<br/>Comprobar el acceso autorizado<br/>⏱️ 10 min"]
    T5 --> F(["Tablero HTML con los datos del caso, validado contra la lista"])
    classDef t fill:#e8f0fe,stroke:#1f4e79,color:#1f2a44
    classDef f fill:#fff4ce,stroke:#b08900,color:#1f2a44
    class T1,T2,T3,T4,T5 t
    class F f
```

Flujo de acceso seguro de la interfaz:

```mermaid
sequenceDiagram
    participant U as Participante
    participant H as Interfaz HTML (localhost)
    participant E as Microsoft Entra ID
    participant G as Microsoft Graph
    participant S as Lista SharePoint
    U->>H: Iniciar sesión
    H->>E: MSAL: inicio de sesión delegado
    E-->>H: Token de acceso (Sites.Read.All)
    H->>G: GET sitio y elementos de la lista
    G->>S: Lee con los permisos del usuario
    S-->>G: Elementos
    G-->>H: JSON
    H-->>U: Tablero con indicadores y tabla
```

## Duración aproximada:

- 60 minutos.

## Tabla de ayuda:

Utiliza esta información durante el laboratorio.

| Elemento | Valor |
|---|---|
| Copilot Studio | [https://copilotstudio.microsoft.com](https://copilotstudio.microsoft.com) |
| Power Automate | [https://make.powerautomate.com](https://make.powerautomate.com) |
| Entorno de Power Platform | `Nexa-Curso` (proporcionado por el instructor) |
| Sitio de SharePoint | `https://[TENANT].sharepoint.com/sites/NexaOperaciones` |
| Lista compartida | `Solicitudes_[INICIALES]` |
| Usuario y contraseña | Cuenta del curso entregada por el instructor por el canal autorizado |
| Id. de aplicación (cliente) | Proporcionado por el instructor (registro de aplicación del curso) |
| Id. de inquilino | Proporcionado por el instructor |
| URI de redirección | `http://localhost:8080/` |
| Servidor local | Python 3 (`python -m http.server 8080`) o la extensión Live Server de Visual Studio Code en el puerto 8080 |

> Sustituye `[INICIALES]` por tus iniciales en mayúsculas en todos los nombres (por ejemplo, `Solicitudes_LMR`). Todos los datos del caso son ficticios. No escribas contraseñas ni tokens en capturas ni en el chat del agente.

## Entorno de laboratorio

| Componente | Versión | Uso en la práctica | Fuente oficial |
|---|---|---|---|
| Interfaz HTML preconfigurada | Incluida en el repositorio | Visualización dinámica de la lista | recursos/interfaz_html/index.html |
| Microsoft Graph + MSAL.js | API v1.0 · MSAL Browser 2.38.3 | Acceso seguro delegado a la lista | https://learn.microsoft.com/es-es/graph/api/listitem-list |
| Microsoft SharePoint Online | Servicio administrado | Lista compartida y biblioteca de documentos | https://learn.microsoft.com/es-es/sharepoint/ |
| Microsoft Copilot Studio | Servicio administrado (versión vigente) | Agente con orquestación estándar, temas y herramientas | https://learn.microsoft.com/es-es/microsoft-copilot-studio/ |
| Agent flows de Copilot Studio | Servicio administrado | Acciones y automatizaciones del agente | https://learn.microsoft.com/es-es/microsoft-copilot-studio/flows-overview |
| Microsoft Edge o Google Chrome | Versión actual | Acceso a los servicios | https://www.microsoft.com/es-es/edge |

> Copilot Studio y Power Automate son servicios que se actualizan continuamente; los nombres de botones pueden variar ligeramente. Crea el agente siempre con **Otra forma de crear → Build with standard orchestration**, como indica el temario.

## Recursos

| Recurso | Descripción |
|---|---|
| [interfaz_html/index.html](recursos/interfaz_html/index.html) | Interfaz HTML preconfigurada: inicio de sesión, indicadores, filtros y tabla. |
| [interfaz_html/config.js](recursos/interfaz_html/config.js) | Archivo de configuración que se completa en la Tarea 1 (no contiene secretos). |
| Lista `Solicitudes_[INICIALES]` | Datos de las prácticas 1 y 2. |

## Instrucciones

### Tarea 1. Preparar la interfaz preconfigurada (10 min)

**Objetivo de la tarea:** Tener la carpeta `interfaz_html` en tu equipo con `config.js` completado.

Paso 1. Descargar `index.html` y `config.js` de la carpeta [recursos/interfaz_html](recursos/interfaz_html/config.js) y guardarlos en `C:\Nexa\interfaz_html` (o `~/Nexa/interfaz_html`).

Paso 2. Abrir `config.js` en Visual Studio Code y sustituir `clientId`, `tenantId`, `sharePointHost` y `sitePath` con los datos entregados por el instructor, y `listName` con `Solicitudes_[INICIALES]`. Guardar.

Paso 3. Revisar `index.html` y localizar las dos llamadas a Microsoft Graph: la que obtiene el sitio (`/sites/{host}:{ruta}`) y la que obtiene los elementos de la lista (`/lists/{lista}/items?expand=fields`). Comprobar que no hay contraseñas ni secretos en los archivos.

> ✅ **Comprobación:** `config.js` contiene tus valores y no hay ningún secreto en los archivos.

### Tarea 2. Iniciar la interfaz y autenticarse (10 min)

**Objetivo de la tarea:** Tener el tablero abierto en `http://localhost:8080/` con sesión iniciada.

Paso 1. Abrir una terminal en la carpeta `interfaz_html` y ejecutar:

```powershell
python -m http.server 8080
```

Alternativa: en Visual Studio Code, clic derecho sobre `index.html` > **Open with Live Server** (configura el puerto 8080).

Paso 2. Abrir `http://localhost:8080/` en el navegador y seleccionar **Iniciar sesión**. En la ventana emergente, usar la cuenta del curso y aceptar el permiso de lectura si se solicita.

Paso 3. Comprobar que el encabezado muestra `Sesión: [tu cuenta]` y que el mensaje de estado indica cuántos registros se leyeron de la lista.

> ✅ **Comprobación:** El estado indica "Lista Solicitudes_[INICIALES] consultada" con el número de registros.

### Tarea 3. Visualizar dinámicamente los datos del caso (15 min)

**Objetivo de la tarea:** Identificar en el tablero las solicitudes escaladas y los documentos procesados por OCR.

Paso 1. Revisar los indicadores: **Total de registros**, **Prioridad alta**, **Escalados a Jira** y **Procesados por OCR**.

Paso 2. En el filtro de origen, seleccionar `OCR` y comprobar que aparecen las tres órdenes de la Práctica 2 marcadas con una barra morada.

Paso 3. Seleccionar prioridad `Alta` y comprobar que las solicitudes escaladas muestran su **Clave Jira**.

Paso 4. Escribir `Delta` en el cuadro de búsqueda y comprobar que se combinan registros manuales y de OCR del mismo cliente.

> ✅ **Comprobación:** Los indicadores y filtros muestran las órdenes OCR y las claves de Jira de las prácticas anteriores.

### Tarea 4. Contrastar con la lista y comprobar la actualización (15 min)

**Objetivo de la tarea:** Comprobar que el tablero refleja exactamente la lista y los cambios posteriores.

Paso 1. Abrir la lista `Solicitudes_[INICIALES]` en otra pestaña y comparar el total de elementos y los valores de dos registros (uno manual y uno OCR) con el tablero: cliente, prioridad, estado, folio y monto.

Paso 2. En la lista, registrar un nuevo elemento: Title `Falla en lector de códigos`, Cliente `Grupo Logístico Delta`, Prioridad `Alta`, Estado `Nuevo`, Origen `Manual`.

Paso 3. Esperar a que el flujo automático de la Práctica 1 lo escale (1 a 3 minutos) y, en el tablero, seleccionar **Actualizar datos**. Comprobar que aparece el registro con su **Clave Jira** y que el indicador de escalados aumentó en uno.

Paso 4. Cargar de nuevo cualquiera de los documentos de la Práctica 2 en la biblioteca con otro nombre (por ejemplo `OS-2026-0415_copia.png`), esperar el flujo OCR y actualizar el tablero para ver el nuevo registro OCR.

> ✅ **Comprobación:** Los totales y los valores del tablero coinciden con la lista, y los registros nuevos aparecen al actualizar.

### Tarea 5. Comprobar el acceso autorizado (10 min)

**Objetivo de la tarea:** Demostrar que el tablero solo muestra datos a una cuenta autorizada.

Paso 1. Seleccionar **Cerrar sesión** y comprobar que la tabla queda vacía y el botón **Actualizar datos** se desactiva.

Paso 2. Abrir las herramientas de desarrollo del navegador (F12) > **Aplicación > Almacenamiento de sesión** y comprobar que, tras cerrar sesión, no quedan tokens almacenados.

Paso 3. Cambiar temporalmente `listName` en `config.js` por una lista inexistente (`Lista_inexistente`), recargar e iniciar sesión: comprobar que el estado muestra un error 404 controlado. Restaurar el valor correcto.

Paso 4. Explicar con el instructor por qué otra cuenta sin permisos en el sitio recibiría un error 403 aunque tuviera el archivo HTML: el acceso depende del token de Entra ID y de los permisos de SharePoint, no del código de la página.

Paso 5. Detener el servidor local con **Ctrl+C**.

> ✅ **Comprobación:** Sin sesión no se muestran datos; los errores de acceso se muestran de forma controlada.

### Resultado esperado

Al finalizar la práctica deberás contar con:

- La interfaz HTML conectada a `Solicitudes_[INICIALES]` mediante MSAL y Microsoft Graph, sin secretos en el código.
- Indicadores y filtros que muestran las solicitudes escaladas a Jira y los registros procesados por OCR.
- La comprobación de correspondencia entre el tablero y la lista, incluidos registros nuevos.
- La evidencia de que solo una cuenta autorizada puede consultar los datos.

<!-- Agregar captura del resultado esperado: ../images/p03-resultado.png -->

## Resumen

Durante esta práctica:

- Se configuró una interfaz HTML preconfigurada para leer la lista compartida con acceso delegado y seguro.
- Se visualizaron dinámicamente los resultados de las prácticas 1 y 2.
- Se validó la correspondencia de los datos y el control de acceso.

**Continuidad del caso:** con esta práctica se cierra el caso integrado: agente y procesos automáticos (Práctica 1), procesamiento documental con OCR (Práctica 2) y visualización autorizada (Práctica 3) sobre la misma lista compartida.

## Solución de problemas frecuentes

| Síntoma | Causa probable | Solución |
|---|---|---|
| `AADSTS50011` en la ventana de inicio de sesión | El URI de redirección no coincide con el registrado | Abrir la página exactamente en `http://localhost:8080/` (con la barra final) o pedir al instructor que registre el URI. |
| `AADSTS65001` o solicitud de consentimiento de administrador | El permiso `Sites.Read.All` no tiene consentimiento | Avisar al instructor para que otorgue el consentimiento en el registro de aplicación. |
| Error 404 al consultar | Ruta del sitio o nombre de la lista incorrectos | Revisar `sitePath` y `listName` en `config.js` (respetar mayúsculas y la barra inicial). |
| Error 403 | La cuenta no tiene permisos en el sitio | Usar la cuenta del curso o solicitar acceso al sitio. |
| La ventana emergente no aparece | El navegador bloquea ventanas emergentes | Permitir ventanas emergentes para `localhost` y volver a intentar. |
| `python` no se reconoce | Python no está instalado o no está en PATH | Usar Live Server de Visual Studio Code en el puerto 8080. |

## Recursos opcionales y referencias

- [Listar elementos de una lista con Microsoft Graph](https://learn.microsoft.com/es-es/graph/api/listitem-list)
- [Obtener un sitio por ruta con Microsoft Graph](https://learn.microsoft.com/es-es/graph/api/site-getbypath)
- [MSAL.js para aplicaciones de página única](https://learn.microsoft.com/es-es/entra/identity-platform/msal-js-initializing-client-applications)
- [Registrar una aplicación de página única](https://learn.microsoft.com/es-es/entra/identity-platform/scenario-spa-app-registration)
- [Permisos de Microsoft Graph (Sites.Read.All)](https://learn.microsoft.com/es-es/graph/permissions-reference)

---

[⬅ Anterior: Práctica 2](../Capitulo02/README.md) | [Inicio](../README.md)
