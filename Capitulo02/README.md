# Práctica 2. Automatización inteligente con OCR

**Módulo 2. Implementación de flujos inteligentes con OCR para el procesamiento automatizado de documentos**

## Objetivo de la práctica:

Al finalizar la práctica, serás capaz de:

- Integrar el reconocimiento de texto de AI Builder en un agent flow.
- Procesar el texto reconocido y relacionarlo con las columnas de la lista compartida.
- Validar la persistencia de los datos y su consulta posterior por el agente.

**Objetivo del temario:** Implementar y comprobar la continuidad entre el procesamiento documental automatizado, el almacenamiento en SharePoint y la utilización del resultado por el agente empresarial.

**Descripción:** Nexa recibe órdenes de servicio en PDF y en imagen. Ampliarás el caso con un agent flow que se activa al cargar un documento en SharePoint, reconoce su texto con el modelo precompilado de AI Builder, extrae folio, cliente, fecha, tipo de servicio, monto y prioridad, y los guarda en la lista compartida con Origen = OCR. Validarás la diferencia entre el texto reconocido, los datos procesados y el registro persistido, y comprobarás que el agente de la Práctica 1 consulta el resultado.

## Objetivo Visual

Actividades de la práctica y su duración:

```mermaid
flowchart LR
    I(["Inicio"])
    I --> T1["Tarea 1<br/>Preparar la biblioteca y los documentos<br/>⏱️ 10 min"]
    T1 --> T2["Tarea 2<br/>Crear el agent flow con reconocimiento de texto<br/>⏱️ 25 min"]
    T2 --> T3["Tarea 3<br/>Procesar los datos y guardarlos en la lista<br/>⏱️ 25 min"]
    T3 --> T4["Tarea 4<br/>Probar con los tres documentos y contrastar resultados<br/>⏱️ 15 min"]
    T4 --> T5["Tarea 5<br/>Consultar el resultado desde el agente<br/>⏱️ 15 min"]
    T5 --> F(["Órdenes de servicio registradas con Origen = OCR y consultables por el agente"])
    classDef t fill:#e8f0fe,stroke:#1f4e79,color:#1f2a44
    classDef f fill:#fff4ce,stroke:#b08900,color:#1f2a44
    class T1,T2,T3,T4,T5 t
    class F f
```

Recorrido de un documento en el flujo:

```mermaid
flowchart LR
    D["PDF o imagen<br/>Orden de servicio"] -->|"se carga"| B[("Biblioteca<br/>Entrada_[INICIALES]")]
    B -->|"desencadenador"| F[["Agent flow OCR"]]
    F --> O["AI Builder<br/>Reconocer texto"]
    O --> TX["Texto reconocido<br/>(líneas)"]
    TX --> PR["Datos procesados<br/>Folio, Cliente, Fecha, Monto..."]
    PR --> L[("Lista Solicitudes_[INICIALES]<br/>Origen = OCR")]
    L --> A["Agente Operaciones Nexa<br/>tema Consultar solicitudes"]
    style O fill:#e8f0fe,stroke:#1f4e79
    style L fill:#e6f4ea,stroke:#1e7b34
    style A fill:#fff4ce,stroke:#b08900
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
| Biblioteca de documentos | `Entrada_[INICIALES]` (se crea en la Tarea 1) |
| Documentos de prueba | `OS-2026-0412.pdf` (PDF digital), `OS-2026-0415.png` (imagen), `OS-2026-0419_escaneado.pdf` (PDF escaneado) |
| Créditos de AI Builder | Asignados al entorno por el administrador |

> Sustituye `[INICIALES]` por tus iniciales en mayúsculas en todos los nombres (por ejemplo, `Solicitudes_LMR`). Todos los datos del caso son ficticios. No escribas contraseñas ni tokens en capturas ni en el chat del agente.

## Entorno de laboratorio

| Componente | Versión | Uso en la práctica | Fuente oficial |
|---|---|---|---|
| Microsoft Copilot Studio | Servicio administrado (versión vigente) | Agente con orquestación estándar, temas y herramientas | https://learn.microsoft.com/es-es/microsoft-copilot-studio/ |
| Agent flows de Copilot Studio | Servicio administrado | Acciones y automatizaciones del agente | https://learn.microsoft.com/es-es/microsoft-copilot-studio/flows-overview |
| AI Builder · Reconocimiento de texto | Modelo precompilado | OCR de PDF e imágenes | https://learn.microsoft.com/es-es/ai-builder/prebuilt-text-recognizer |
| Microsoft Power Automate | Servicio administrado | Apoyo a la automatización y revisión de ejecuciones | https://learn.microsoft.com/es-es/power-automate/ |
| Microsoft SharePoint Online | Servicio administrado | Lista compartida y biblioteca de documentos | https://learn.microsoft.com/es-es/sharepoint/ |
| Microsoft Edge o Google Chrome | Versión actual | Acceso a los servicios | https://www.microsoft.com/es-es/edge |

> Copilot Studio y Power Automate son servicios que se actualizan continuamente; los nombres de botones pueden variar ligeramente. Crea el agente siempre con **Otra forma de crear → Build with standard orchestration**, como indica el temario.

## Recursos

| Recurso | Descripción |
|---|---|
| [OS-2026-0412.pdf](recursos/documentos/OS-2026-0412.pdf) | Orden de servicio en PDF digital (prioridad Alta). |
| [OS-2026-0415.png](recursos/documentos/OS-2026-0415.png) | Orden de servicio como imagen (prioridad Media). |
| [OS-2026-0419_escaneado.pdf](recursos/documentos/OS-2026-0419_escaneado.pdf) | Orden de servicio escaneada y ligeramente girada (prioridad Baja). |
| Lista `Solicitudes_[INICIALES]` | Lista compartida de la Práctica 1. |
| Agente `Agente Operaciones Nexa [INICIALES]` | Agente de la Práctica 1. |

## Instrucciones

### Tarea 1. Preparar la biblioteca y los documentos (10 min)

**Objetivo de la tarea:** Tener la biblioteca `Entrada_[INICIALES]` y los tres documentos de prueba en tu equipo.

Paso 1. Descargar los tres documentos de la carpeta [recursos/documentos](recursos/documentos/OS-2026-0412.pdf) de este repositorio (selecciona cada archivo y descárgalo).

Paso 2. Abrir uno de los documentos y anotar cómo están rotulados los campos: `Folio:`, `Cliente:`, `Fecha:`, `Tipo de servicio:`, `Monto total:` y `Prioridad:`.

Paso 3. En el sitio del curso, seleccionar **Nuevo > Biblioteca de documentos > Biblioteca en blanco** y nombrarla `Entrada_[INICIALES]`. No cargar todavía los documentos.

> ✅ **Comprobación:** La biblioteca existe y está vacía; tienes los tres archivos en tu equipo.

### Tarea 2. Crear el agent flow con reconocimiento de texto (25 min)

**Objetivo de la tarea:** Tener un agent flow que se active con cada archivo nuevo y obtenga las líneas de texto reconocidas.

Paso 1. En Copilot Studio, abrir **Flujos > Nuevo agent flow**. Elegir el desencadenador de SharePoint **Cuando se crea un archivo (solo propiedades)** con el sitio del curso y la biblioteca `Entrada_[INICIALES]`.

Paso 2. Agregar SharePoint **Obtener contenido de archivo** con **Identificador de archivo** = `Identificador` del desencadenador.

Paso 3. Agregar la acción de AI Builder **Reconocer texto en una imagen o en un documento PDF** y, en **Imagen**, asignar **Contenido del archivo** de la acción anterior.

Paso 4. Agregar **Seleccionar** con **Desde** = la lista **Líneas** (*lines*) del resultado del reconocimiento y **Asignar** = **Texto** de cada línea (cambia el editor a modo texto para que el resultado sea un arreglo de cadenas). Si el diseñador inserta un bloque **Aplicar a cada uno** por páginas, déjalo.

Paso 5. Agregar **Redactar** con el nombre `Texto_reconocido` y la expresión:

```text
join(body('Seleccionar'), '|')
```

El separador `|` permite ubicar cada campo dentro del texto completo en la Tarea 3.

Paso 6. Guardar el borrador. Seleccionar **Probar > Manualmente**, cargar `OS-2026-0412.pdf` en la biblioteca y revisar la ejecución: el paso `Texto_reconocido` debe mostrar el folio, el cliente y el monto separados por `|`.

> ✅ **Comprobación:** La salida de `Texto_reconocido` contiene `Folio: OS-2026-0412` y `Monto total: MXN 18,450.00`.

### Tarea 3. Procesar los datos y guardarlos en la lista (25 min)

**Objetivo de la tarea:** Tener cada documento registrado en `Solicitudes_[INICIALES]` con Origen = OCR.

Paso 1. Agregar SharePoint **Crear elemento** con el sitio del curso y la lista `Solicitudes_[INICIALES]`.

Paso 2. Asignar las columnas con las siguientes expresiones (cada una extrae el valor que sigue al rótulo hasta el siguiente `|`):

```text
Title:      concat('Orden de servicio ', trim(first(split(last(split(outputs('Texto_reconocido'),'Folio:')),'|'))))
Folio:      trim(first(split(last(split(outputs('Texto_reconocido'),'Folio:')),'|')))
Cliente:    trim(first(split(last(split(outputs('Texto_reconocido'),'Cliente:')),'|')))
Prioridad:  trim(first(split(last(split(outputs('Texto_reconocido'),'Prioridad:')),'|')))
Monto:      float(replace(replace(trim(first(split(last(split(outputs('Texto_reconocido'),'Monto total:')),'|'))),'MXN',''),',',''))
Estado:     Nuevo
Origen:     OCR
```

Escribe `Nuevo` y `OCR` como texto fijo; el resto en la pestaña **Expresión**.

Paso 3. Guardar y publicar el flujo como `Procesar ordenes OCR [INICIALES]`. Confirmar que quede **Activado**.

Paso 4. Eliminar de la lista el registro de prueba que se haya creado en la Tarea 2, si existe, para comenzar la validación limpia.

> ✅ **Comprobación:** El flujo está publicado y activado, y la acción Crear elemento no muestra errores de expresión.

### Tarea 4. Probar con los tres documentos y contrastar resultados (15 min)

**Objetivo de la tarea:** Comprobar, para cada documento, el texto reconocido, los datos procesados y el registro guardado.

Paso 1. Cargar en la biblioteca `Entrada_[INICIALES]` los tres documentos: `OS-2026-0412.pdf`, `OS-2026-0415.png` y `OS-2026-0419_escaneado.pdf`.

Paso 2. Abrir el historial de ejecuciones y, para cada ejecución, comparar tres niveles: **texto reconocido** (salida de AI Builder), **datos procesados** (entradas de Crear elemento) y **registro persistido** (elemento en la lista).

Paso 3. Comprobar en la lista que existen tres elementos con **Origen = OCR**, el folio correcto y los montos 18450, 7200 y 3150.

Paso 4. Revisar especialmente el documento escaneado: si algún campo se reconoció con errores (por ejemplo, un espacio extra o una letra distinta), corregirlo manualmente en la lista y anotar la causa (calidad de imagen o inclinación).

Paso 5. Observar la lista: la orden `OS-2026-0412` tiene prioridad **Alta**; comprobar si el flujo automático de la Práctica 1 la escaló a Jira y le asignó **ClaveJira**.

> ✅ **Comprobación:** Hay tres elementos con Origen = OCR y montos correctos; la orden de prioridad Alta tiene clave de Jira.

### Tarea 5. Consultar el resultado desde el agente (15 min)

**Objetivo de la tarea:** Comprobar que el agente de la Práctica 1 utiliza la información procesada por OCR.

Paso 1. Abrir el agente `Agente Operaciones Nexa [INICIALES]` y, en el panel **Probar**, escribir `consultar solicitud` y responder `OS-2026-0415`.

Paso 2. Comprobar que la respuesta incluye el cliente **Grupo Logístico Delta**, la prioridad **Media** y el folio.

Paso 3. Repetir con `Hospital` y comprobar que aparecen tanto la solicitud manual como la orden procesada por OCR.

Paso 4. Escribir `crear incidencia` y crear una incidencia para la orden `OS-2026-0419` indicando en la descripción el folio y el monto obtenidos por OCR. Anotar la clave devuelta.

Paso 5. Publicar el agente si se modificó algún tema.

> ✅ **Comprobación:** El agente devuelve los datos de las órdenes procesadas por OCR sin consultar el documento original.

### Resultado esperado

Al finalizar la práctica deberás contar con:

- El agent flow `Procesar ordenes OCR [INICIALES]` activado y desencadenado por la biblioteca `Entrada_[INICIALES]`.
- Tres órdenes de servicio registradas en la lista compartida con **Origen = OCR**.
- La evidencia de la diferencia entre texto reconocido, datos procesados y registro persistido.
- El agente de la Práctica 1 consultando y utilizando los resultados del OCR.

<!-- Agregar captura del resultado esperado: ../images/p02-resultado.png -->

## Resumen

Durante esta práctica:

- Se integró el modelo precompilado de reconocimiento de texto de AI Builder en un agent flow.
- Se transformó el texto reconocido en datos estructurados y se guardó en la lista compartida.
- Se comprobó la continuidad con la Práctica 1: escalamiento automático a Jira y consulta desde el agente.

**Continuidad del caso:** los registros con Origen = OCR se visualizan en la Práctica 3 desde la interfaz HTML.

## Solución de problemas frecuentes

| Síntoma | Causa probable | Solución |
|---|---|---|
| El desencadenador no se activa | El flujo no está publicado o se eligió otra biblioteca | Publicar, comprobar que esté activado y cargar un archivo nuevo (los archivos ya cargados no lo activan). |
| AI Builder devuelve un error de créditos o de modelo | El entorno no tiene capacidad de AI Builder asignada | Avisar al instructor; el Setup Guide indica cómo asignar capacidad. |
| Un campo queda vacío o con texto de más | El rótulo se reconoció distinto (por ejemplo, `Folio :`) | Revisar el texto reconocido y ajustar el rótulo en la expresión o corregir el dato en la lista. |
| Error al convertir Monto | El texto contiene caracteres no numéricos | Revisar la salida y quitar los caracteres adicionales con otra función `replace`. |
| El agente no encuentra la orden | El tema busca por cliente, asunto o folio exacto | Escribir el folio completo (`OS-2026-0415`) o parte del nombre del cliente. |

## Recursos opcionales y referencias

- [Modelo de reconocimiento de texto de AI Builder](https://learn.microsoft.com/es-es/ai-builder/prebuilt-text-recognizer)
- [Usar el reconocimiento de texto en Power Automate](https://learn.microsoft.com/es-es/ai-builder/flow-text-recognizer)
- [Agent flows en Copilot Studio](https://learn.microsoft.com/es-es/microsoft-copilot-studio/flows-overview)
- [Referencia de funciones de expresiones](https://learn.microsoft.com/es-es/azure/logic-apps/workflow-definition-language-functions-reference)
- [Créditos y capacidad de AI Builder](https://learn.microsoft.com/es-es/ai-builder/credit-management)

---

[⬅ Anterior: Práctica 1](../Capitulo01/README.md) | [Inicio](../README.md) | [Siguiente: Práctica 3 ➡](../Capitulo03/README.md)
