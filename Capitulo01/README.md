# Práctica 1. Creación de un agente autónomo con integraciones empresariales

**Módulo 1. Creación de agentes autónomos con Copilot Studio e integración con SharePoint, Jira y Confluence**

## Objetivo de la práctica:

Al finalizar la práctica, serás capaz de:

- Identificar el evento que inicia el proceso y las acciones que debe ejecutar el agente.
- Crear un agente con orquestación estándar y configurar sus conexiones con SharePoint, Jira y Confluence.
- Ejecutar consultas y acciones del agente mediante agent flows invocados desde temas.
- Validar la activación automática del proceso cuando se registra una solicitud de prioridad Alta.

**Objetivo del temario:** Construir y validar la base del caso integrado, relacionando las conexiones empresariales, las acciones del agente y la activación automática del proceso.

**Descripción:** Nexa Servicios Industriales (empresa ficticia) recibe solicitudes de servicio de sus clientes. Configurarás un agente en Copilot Studio que consulta la lista compartida de SharePoint, busca procedimientos en Confluence y crea o consulta incidencias en Jira mediante agent flows. Además, un agent flow con desencadenador de SharePoint iniciará el proceso automáticamente cada vez que se registre una solicitud de prioridad Alta. Los componentes quedan listos para las prácticas 2 y 3.

## Objetivo Visual

Actividades de la práctica y su duración:

```mermaid
flowchart LR
    I(["Inicio"])
    I --> T1["Tarea 1<br/>Preparar la lista compartida y comprobar los recursos<br/>⏱️ 12 min"]
    T1 --> T2["Tarea 2<br/>Crear el agente con orquestación estándar<br/>⏱️ 13 min"]
    T2 --> T3["Tarea 3<br/>Consultar solicitudes con un agent flow<br/>⏱️ 18 min"]
    T3 --> T4["Tarea 4<br/>Consultar procedimientos en Confluence<br/>⏱️ 12 min"]
    T4 --> T5["Tarea 5<br/>Crear incidencias en Jira y activar el proceso automático<br/>⏱️ 25 min"]
    T5 --> T6["Tarea 6<br/>Validar el caso integrado de principio a fin<br/>⏱️ 10 min"]
    T6 --> F(["Agente con tres herramientas y proceso automático validado"])
    classDef t fill:#e8f0fe,stroke:#1f4e79,color:#1f2a44
    classDef f fill:#fff4ce,stroke:#b08900,color:#1f2a44
    class T1,T2,T3,T4,T5,T6 t
    class F f
```

Arquitectura del caso que se construye en esta práctica:

```mermaid
flowchart LR
    U["Usuario de operaciones"] -->|"conversación"| A["Agente Operaciones Nexa<br/>orquestación estándar"]
    A --> T1["Tema: Consultar solicitudes"] --> F1[["Agent flow<br/>Consultar solicitudes"]] --> SP[("Lista SharePoint<br/>Solicitudes_INICIALES")]
    A --> T2["Tema: Consultar procedimiento"] --> F2[["Agent flow<br/>Buscar en Confluence"]] --> CF[("Confluence<br/>espacio NEXAOPS")]
    A --> T3["Tema: Crear incidencia"] --> F3[["Agent flow<br/>Crear incidencia Jira"]] --> JI[("Jira<br/>proyecto SOP")]
    SP -. "evento: nuevo elemento Prioridad = Alta" .-> F4[["Agent flow automático<br/>Escalar solicitud"]]
    F4 --> JI
    F4 -->|"actualiza ClaveJira y Estado"| SP
    style A fill:#e8f0fe,stroke:#1f4e79
    style F4 fill:#fff4ce,stroke:#b08900
```

## Duración aproximada:

- 90 minutos.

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
| Proyecto de Jira | Clave `SOP` · tipo de incidencia `Task` o `Incidencia` (según el proyecto) |
| Espacio de Confluence | `Nexa Operaciones` (clave `NEXAOPS`) |
| Conexiones | Jira y Confluence: creadas por el instructor en el entorno; selecciónalas cuando el diseñador las solicite |

> Sustituye `[INICIALES]` por tus iniciales en mayúsculas en todos los nombres (por ejemplo, `Solicitudes_LMR`). Todos los datos del caso son ficticios. No escribas contraseñas ni tokens en capturas ni en el chat del agente.

## Entorno de laboratorio

| Componente | Versión | Uso en la práctica | Fuente oficial |
|---|---|---|---|
| Microsoft Copilot Studio | Servicio administrado (versión vigente) | Agente con orquestación estándar, temas y herramientas | https://learn.microsoft.com/es-es/microsoft-copilot-studio/ |
| Agent flows de Copilot Studio | Servicio administrado | Acciones y automatizaciones del agente | https://learn.microsoft.com/es-es/microsoft-copilot-studio/flows-overview |
| Microsoft Power Automate | Servicio administrado | Apoyo a la automatización y revisión de ejecuciones | https://learn.microsoft.com/es-es/power-automate/ |
| Microsoft SharePoint Online | Servicio administrado | Lista compartida y biblioteca de documentos | https://learn.microsoft.com/es-es/sharepoint/ |
| Jira Cloud + conector Jira | Servicio administrado / conector estándar | Consulta y creación de incidencias | https://learn.microsoft.com/es-es/connectors/jira/ |
| Confluence Cloud + conector Confluence | Servicio administrado / conector | Consulta de procedimientos | https://learn.microsoft.com/es-es/connectors/confluence/ |
| Microsoft Edge o Google Chrome | Versión actual | Acceso a los servicios | https://www.microsoft.com/es-es/edge |

> Copilot Studio y Power Automate son servicios que se actualizan continuamente; los nombres de botones pueden variar ligeramente. Crea el agente siempre con **Otra forma de crear → Build with standard orchestration**, como indica el temario.

## Recursos

| Recurso | Descripción |
|---|---|
| [Solicitudes_Plantilla.csv](recursos/Solicitudes_Plantilla.csv) | Estructura y 5 registros de ejemplo de la lista compartida. |
| [Confluence_Base_Conocimiento.md](recursos/Confluence_Base_Conocimiento.md) | Procedimientos PRC-01 a PRC-03 publicados en Confluence. |
| [Setup Guide](../SETUP_GUIDE.md) | Recursos que el instructor habilita antes del curso. |

## Instrucciones

### Tarea 1. Preparar la lista compartida y comprobar los recursos (12 min)

**Objetivo de la tarea:** Tener la lista `Solicitudes_[INICIALES]` con sus columnas y confirmar el acceso a Jira y Confluence.

Paso 1. Descargar [Solicitudes_Plantilla.csv](recursos/Solicitudes_Plantilla.csv) a tu equipo.

Paso 2. Abrir el sitio de SharePoint del curso y seleccionar **Nuevo > Lista > Desde CSV**. Cargar el archivo, comprobar que la columna **Title** quede como título, cambiar el tipo de **Monto** a **Número** y crear la lista con el nombre `Solicitudes_[INICIALES]`.

Paso 3. Abrir la lista y comprobar que aparecen 5 registros y las columnas Title, Cliente, Prioridad, Estado, Origen, ClaveJira, Folio y Monto.

Paso 4. Abrir Jira en otra pestaña, entrar al proyecto **SOP** y anotar el tipo de incidencia disponible. Abrir Confluence y comprobar que el espacio **Nexa Operaciones** muestra las páginas PRC-01, PRC-02 y PRC-03.

Paso 5. Anotar en un bloc de notas el **evento** que iniciará el proceso (alta de un elemento con Prioridad = Alta) y las **acciones** esperadas (crear incidencia en Jira, guardar la clave y cambiar el estado a Escalado).

> ✅ **Comprobación:** La lista tiene 5 registros y puedes ver el proyecto SOP y las tres páginas de Confluence.

### Tarea 2. Crear el agente con orquestación estándar (13 min)

**Objetivo de la tarea:** Tener el agente `Agente Operaciones Nexa [INICIALES]` creado, con instrucciones y la lista como conocimiento.

Paso 1. Abrir [Copilot Studio](https://copilotstudio.microsoft.com), comprobar arriba a la derecha que el entorno sea `Nexa-Curso` y seleccionar **Crear**.

Paso 2. Seleccionar **Otra forma de crear** y elegir **Build with standard orchestration**. Asignar el nombre `Agente Operaciones Nexa [INICIALES]` y el idioma **Español**. Seleccionar **Crear**.

Paso 3. En **Información general > Instrucciones** (o **Descripción**, según la vista), escribir:

```text
Eres el asistente de operaciones de Nexa Servicios Industriales.
Ayudas a consultar solicitudes de servicio, procedimientos internos e incidencias de Jira.
Responde en español, de forma breve y con los datos exactos que devuelvan las herramientas.
Si una herramienta no devuelve datos, indícalo y no inventes información.
```

Paso 4. En **Conocimiento**, seleccionar **Agregar conocimiento > SharePoint**, pegar la dirección del sitio del curso y seleccionar **Agregar**. Guardar.

> ✅ **Comprobación:** El agente aparece en la lista de agentes y su pestaña Conocimiento muestra el sitio de SharePoint.

### Tarea 3. Consultar solicitudes con un agent flow (18 min)

**Objetivo de la tarea:** Tener el tema **Consultar solicitudes** que llama a un agent flow y responde con los datos de la lista.

Paso 1. En el agente, abrir **Herramientas** (o **Acciones**) y seleccionar **Agregar una herramienta > Nueva herramienta > Agent flow**. Se abre el diseñador con el desencadenador **Cuando un agente llama al flujo** y la acción **Responder al agente**.

Paso 2. En el desencadenador, agregar una entrada de tipo **Texto** llamada `busqueda`.

Paso 3. Agregar entre ambos pasos la acción de SharePoint **Obtener elementos**: sitio del curso, lista `Solicitudes_[INICIALES]` y, en **Consulta de filtro**, la expresión:

```text
substringof('@{triggerBody()?['text']}',Cliente) or substringof('@{triggerBody()?['text']}',Title) or Folio eq '@{triggerBody()?['text']}'
```

Si tu entrada tiene otro nombre interno, selecciónala desde el contenido dinámico en lugar de escribir `triggerBody()?['text']`.

Paso 4. Agregar **Seleccionar** con **Desde** = `value` de Obtener elementos y, en modo texto, la asignación:

```text
concat(item()?['Title'], ' | Cliente: ', item()?['Cliente'], ' | Prioridad: ', item()?['Prioridad'], ' | Estado: ', item()?['Estado'], ' | Jira: ', coalesce(item()?['ClaveJira'],'-'), ' | Folio: ', coalesce(item()?['Folio'],'-'))
```

Paso 5. En **Responder al agente**, agregar la salida de texto `resultado` con la expresión:

```text
if(empty(body('Seleccionar')), 'Sin solicitudes para esa búsqueda', join(body('Seleccionar'), decodeUriComponent('%0A')))
```

Paso 6. Seleccionar **Guardar borrador** y luego **Publicar**. Nombrar el flujo `Consultar solicitudes [INICIALES]` y volver al agente.

Paso 7. En **Temas**, crear **Agregar un tema > Desde cero** llamado `Consultar solicitudes`. Frases desencadenadoras: `consultar solicitud`, `estado de la solicitud`, `solicitudes del cliente`.

Paso 8. Agregar un nodo **Formular una pregunta**: "¿Qué cliente, asunto o folio quieres consultar?", identificar **Respuesta completa del usuario** y guardar en la variable `Busqueda`.

Paso 9. Agregar **Llamar a una acción** (o **Agregar una herramienta**) y elegir `Consultar solicitudes [INICIALES]`, asignando `Busqueda` a la entrada `busqueda`. Agregar un nodo **Enviar un mensaje** con la variable de salida `resultado`. Guardar el tema.

Paso 10. En el panel **Probar**, escribir `consultar solicitud` y responder `Delta`.

> ✅ **Comprobación:** El agente devuelve las dos solicitudes de Grupo Logístico Delta con su prioridad y estado.

### Tarea 4. Consultar procedimientos en Confluence (12 min)

**Objetivo de la tarea:** Tener el tema **Consultar procedimiento** que obtiene el contenido de una página de Confluence.

Paso 1. Crear otro agent flow con entrada de texto `procedimiento`. Agregar la acción del conector **Confluence** que lista las páginas de un espacio (por ejemplo, **Get pages in a space**) con el espacio `NEXAOPS`, y seleccionar la conexión de Confluence preparada por el instructor.

Paso 2. Agregar **Filtrar matriz** sobre las páginas devueltas con la condición en modo avanzado:

```text
@contains(toLower(item()?['title']), toLower(triggerBody()?['text']))
```

Paso 3. Agregar la acción de Confluence que obtiene el contenido de una página por Id. con el `id` del primer resultado (`first(body('Filtrar_matriz'))?['id']`) y responder al agente con el título y el cuerpo de la página en la salida `contenido`. Publicar el flujo como `Buscar en Confluence [INICIALES]`.

Paso 4. Crear el tema `Consultar procedimiento` (frases: `procedimiento`, `qué dice el procedimiento`, `política de atención`) con una pregunta que guarde `Procedimiento`, la llamada al flujo y un mensaje con `contenido`. Guardar.

Paso 5. Probar con `procedimiento` y responder `PRC-01`.

> ✅ **Comprobación:** El agente responde con el tiempo máximo de primera respuesta de 30 minutos indicado en PRC-01.

### Tarea 5. Crear incidencias en Jira y activar el proceso automático (25 min)

**Objetivo de la tarea:** Tener el tema **Crear incidencia** y un agent flow automático que escala las solicitudes de prioridad Alta.

Paso 1. Crear un agent flow con entradas `resumen` y `descripcion` (texto). Agregar la acción de Jira **Crear una incidencia nueva (V2)**: instancia de Jira del curso, proyecto `SOP`, tipo de incidencia anotado en la Tarea 1, **Resumen** = `resumen` y **Descripción** = `descripcion`. Responder al agente con la salida `clave` = **Clave** de la incidencia. Publicar como `Crear incidencia Jira [INICIALES]`.

Paso 2. Crear el tema `Crear incidencia` (frases: `crear incidencia`, `abrir ticket`, `reportar falla`) con dos preguntas (resumen y descripción), la llamada al flujo y el mensaje "Incidencia creada: {clave}" usando la variable de salida. Guardar y probar con `abrir ticket`.

Paso 3. En Copilot Studio, abrir **Flujos** (*Flows*) y seleccionar **Nuevo agent flow**. Elegir el desencadenador de SharePoint **Cuando se crea un elemento** con el sitio del curso y la lista `Solicitudes_[INICIALES]`.

Paso 4. Agregar una **Condición**: `Prioridad` es igual a `Alta`. En la rama **Sí**, agregar **Crear una incidencia nueva (V2)** de Jira con:

```text
Resumen:      [Nexa] @{triggerOutputs()?['body/Title']} - @{triggerOutputs()?['body/Cliente']}
Descripción:  Solicitud registrada en SharePoint con prioridad Alta. Id. de elemento: @{triggerOutputs()?['body/ID']}
```

Puedes insertar los campos desde el contenido dinámico del desencadenador en lugar de escribir las expresiones.

Paso 5. Después de crear la incidencia, en la misma rama **Sí**, agregar SharePoint **Actualizar elemento** con el **Id.** del desencadenador, **ClaveJira** = clave de la incidencia, **Estado** = `Escalado` y **Origen** = `Agente`. Guardar, publicar como `Escalar solicitud alta [INICIALES]` y confirmar que quede **Activado**.

> ✅ **Comprobación:** La prueba del tema devuelve una clave con formato `SOP-###` y el flujo automático aparece activado.

### Tarea 6. Validar el caso integrado de principio a fin (10 min)

**Objetivo de la tarea:** Comprobar la activación automática y la consulta del resultado desde el agente.

Paso 1. En la lista `Solicitudes_[INICIALES]`, seleccionar **Nuevo** y registrar: Title `Servidor de nómina sin respuesta`, Cliente `Distribuidora Andina S.A.`, Prioridad `Alta`, Estado `Nuevo`, Origen `Manual`.

Paso 2. Esperar de 1 a 3 minutos y abrir en Copilot Studio **Flujos > Escalar solicitud alta [INICIALES] > Historial de ejecuciones**. Comprobar que la ejecución terminó **Correcta**.

Paso 3. Actualizar la lista y comprobar que el elemento tiene **ClaveJira** y **Estado = Escalado**. Abrir esa clave en Jira.

Paso 4. Registrar otro elemento con Prioridad `Baja` y comprobar que el flujo se ejecuta pero **no** crea incidencia (rama No).

Paso 5. En el panel **Probar** del agente, escribir `consultar solicitud` y responder `Andina`. Seleccionar **Publicar** en el agente para dejarlo disponible en las prácticas 2 y 3.

> ✅ **Comprobación:** La solicitud Alta queda escalada con su clave de Jira y el agente la muestra en la conversación; la solicitud Baja no se escala.

### Resultado esperado

Al finalizar la práctica deberás contar con:

- El agente `Agente Operaciones Nexa [INICIALES]` publicado, creado con orquestación estándar.
- Tres agent flows invocados desde temas: Consultar solicitudes, Buscar en Confluence y Crear incidencia Jira.
- Un agent flow automático que escala a Jira las solicitudes de prioridad Alta y actualiza la lista.
- La lista `Solicitudes_[INICIALES]` con al menos un registro escalado y su clave de Jira.

<!-- Agregar captura del resultado esperado: ../images/p01-resultado.png -->

## Resumen

Durante esta práctica:

- Se distinguió la interacción conversacional (temas que llaman agent flows) de la activación automática por evento (agent flow con desencadenador de SharePoint).
- Se configuraron y probaron las conexiones con SharePoint, Confluence y Jira.
- Se validó el proceso de punta a punta: registro, escalamiento, actualización y consulta desde el agente.

**Continuidad del caso:** la lista `Solicitudes_[INICIALES]` y el tema **Consultar solicitudes** se reutilizan en la Práctica 2 para guardar y consultar los documentos procesados con OCR, y en la Práctica 3 para la visualización HTML.

## Solución de problemas frecuentes

| Síntoma | Causa probable | Solución |
|---|---|---|
| No aparece **Build with standard orchestration** | La opción está dentro de otro menú de creación | Seleccionar **Crear > Otra forma de crear**; si el entorno no la muestra, avisar al instructor antes de continuar. |
| El tema no se activa | Las frases desencadenadoras no coinciden o el tema no se guardó | Guardar el tema, actualizar el panel Probar y usar exactamente una frase desencadenadora. |
| Error de conexión en Jira o Confluence | La conexión no está seleccionada o no tiene permisos | Abrir la acción, elegir la conexión del curso y volver a publicar el flujo. |
| El flujo automático no se ejecuta | El flujo no está publicado o activado, o se eligió otra lista | Revisar el desencadenador, publicar y comprobar que esté **Activado**; crear un nuevo elemento de prueba. |
| Obtener elementos devuelve error de filtro | Nombre interno de columna distinto | Abrir la configuración de la lista, revisar el nombre interno de la columna y corregir la consulta de filtro. |

## Recursos opcionales y referencias

- [Crear y editar agentes en Copilot Studio](https://learn.microsoft.com/es-es/microsoft-copilot-studio/fundamentals-get-started)
- [Agent flows en Copilot Studio](https://learn.microsoft.com/es-es/microsoft-copilot-studio/flows-overview)
- [Llamar un flujo desde un tema](https://learn.microsoft.com/es-es/microsoft-copilot-studio/advanced-flow)
- [Conector de SharePoint](https://learn.microsoft.com/es-es/connectors/sharepointonline/)
- [Conector de Jira](https://learn.microsoft.com/es-es/connectors/jira/)
- [Conector de Confluence](https://learn.microsoft.com/es-es/connectors/confluence/)
- [Consultas de filtro OData en SharePoint](https://learn.microsoft.com/es-es/sharepoint/dev/sp-add-ins/use-odata-query-operations-in-sharepoint-rest-requests)

---

[Inicio](../README.md) | [Siguiente: Práctica 2 ➡](../Capitulo02/README.md)
