# Práctica 1. Creación de un agente autónomo con integraciones empresariales

**Módulo 1. Creación de agentes autónomos con Copilot Studio e integración con SharePoint, Jira y Confluence**

**Escenario:** Fondo Horizonte es una entidad ficticia administradora de fondos de pensiones y cesantías en Colombia que opera con múltiples aliados tecnológicos, firmas auditoras, proveedores de servicios BPO (Business Process Outsourcing) y áreas internas de Operaciones, Tecnología, Riesgo y PMO.

En la situación actual del laboratorio, la gestión documental y operativa de sus procesos internos y de proveedores está fragmentada en distintas plataformas:

- Los contratos de servicios, anexos de seguridad de la información, facturas de proveedores, soportes de afiliación/novedades y actas de entrega se reciben como archivos PDF o imágenes escaneadas —en ocasiones con baja resolución, sellos superpuestos o escaneos inclinados— en bibliotecas de SharePoint.

- Los requerimientos tecnológicos, hallazgos de auditoría, incidencias operativas y bloqueos se gestionan en Jira, mientras que las políticas de cumplimiento normativo, manuales operativos, acuerdos de nivel de servicio (ANS) y guías técnicas se documentan en Confluence.

- Los analistas de operaciones, gestores de proveedores, oficiales de cumplimiento y coordinadores de PMO deben revisar documentos manualmente y consultar varias herramientas por separado para validar requisitos regulatorios, detectar soportes incompletos, hacer seguimiento a tickets bloqueados o identificar riesgos en los tiempos de atención.

En este laboratorio crearás un agente en Copilot Studio para **Fondo Horizonte** capaz de operar de forma autónoma sobre el ecosistema documental y operativo de la entidad, conectándose directamente con **SharePoint**, **Jira** y **Confluence**. A lo largo del ejercicio configurarás sus fuentes de conocimiento empresarial, habilitarás herramientas de acción para consultar y gestionar incidencias o bloqueos operativos, y definirás disparadores e instrucciones de negocio para que el agente cruce políticas internas con el estado real de los entregables y ejecute seguimientos sin intervención manual.

## Duración aproximada:

- 90 minutos.

## Tabla de ayuda:

Utiliza esta información durante el laboratorio.

| Elemento | Valor |
|---|---|
| Copilot Studio | [https://copilotstudio.microsoft.com](https://copilotstudio.microsoft.com) |
| Power Automate | [https://make.powerautomate.com](https://make.powerautomate.com) |
| Sitio de SharePoint | `https://[TENANT].sharepoint.com/sites/FondoHorizonte` |
| Lista compartida | `Solicitudes_[INICIALES]` |
| Conexiones | Jira y Confluence |

> Sustituye `[INICIALES]` por tus iniciales en mayúsculas en todos los nombres (por ejemplo, `Solicitudes_LMR`). Todos los datos del caso son ficticios. No escribas contraseñas ni tokens en capturas ni en el chat del agente.

## Instrucciones

### Tarea 1. Preparar los recursos de conexión al agente (Jira, Confluence y Sharepoint).

> Si ya cuentas con Jira y Confluence, puedes omitir los pasos del 1 al 6. 

Paso 1. Ingresar a: `https://www.atlassian.com/try/cloud/signup`

Paso 2. Usa un correo corporativo para el registro.

Paso 3. Ingresa tus datos, incluyendo el nombre del sitio.

![LabImage](../images/Screenshot_1.png)

Paso 4. Si te consulta qué tipo de trabajo raliarás, para este ejercicio debes dejar **Project management** y **Track work as it flows**.

Paso 5. En el nombre del espacio deja `Fondo Horizonte`. Haz clic en Continue hasta finalizar la configuración, los demás valores quedarán por defecto.

Paso 6. A este punto ya deberíamos tener acceso a Jira.

![LabImage](../images/Screenshot_2.png)

Paso 7. Crea algunos tickets de ejemplo para nuestro ejercicio. Asegurate de crearlos de tipo Task. ✅

- [Alta | En curso] Validación de anexo de seguridad de la información – Proveedor BPO Andes: Revisar el soporte firmado cargado en SharePoint y verificar cumplimiento de cláusulas de protección de datos personales antes de habilitar el acceso a entornos productivos.

- [Crítica | Bloqueada] Discrepancia en factura #FAC-8921 – Servicios Cloud & Soporte: Factura retenida en revisión porque el valor cobrado supera la orden de compra aprobada y el PDF escaneado presenta un sello ilegible en el acta de recibo a satisfacción.

- [Alta | Por hacer] Subsanación de soportes incompletos en lote de traslados y afiliaciones: Gestionar con el proveedor operativo la entrega de formularios de afiliación que llegaron con páginas faltantes o baja resolución durante la ingesta documental.

- [Media | En curso] Auditoría de cumplimiento ANS – Mesa de Ayuda TI (Corte mensual): Consolidar métricas de tiempos de respuesta del último mes y contrastarlas contra los umbrales definidos en la política operativa de Confluence.

- [Alta | Bloqueada] Riesgo de vencimiento en renovación de contrato – Firma Auditora Externa: El contrato marco vence en 10 días hábiles y aún falta el visto bueno de Riesgo Operativo y la carga del certificado de existencia vigente en SharePoint.

- [Media | Por hacer] Homologación de acta de entrega – Módulo de consultas de cesantías: Verificar que los entregables técnicos descritos en el acta correspondan al alcance funcional aprobado y cerrar el hito de PMO.

- [Baja | Listo] Actualización de inventario de proveedores críticos y contactos de escalamiento: Sincronizar la lista maestra de proveedores en SharePoint con los nuevos responsables técnicos designados para atención de incidentes prioritarios.

- [Alta | Por hacer] Revisión de hallazgo de auditoría interna sobre retención documental: Asegurar que los expedientes digitales procesados queden archivados en la biblioteca correspondiente de SharePoint conforme a las tablas de retención normativa.

Paso 8. En el costado superior izquierdo haz clic en el ícono de los 4 cuadros (Cambiar sitios o aplicaciones) y selecciona **Confluence**.

![LabImage](../images/Screenshot_3.png)

Paso 9. Se abrirá una nueva pestaña en tu navegador, acepta la versión trial de 14 días. 

Paso 10. Deja en Documentos, haz clic en continuar y luego genera el borrador de la documentación del ticket de jira seleccionado por defecto. 
Esta pantalla es el asistente generativo de Confluence que toma el contexto de tu ticket de Jira para crear automáticamente tu primera página.

Paso 11. Haz clic en el botón azul **Añadir a Confluence**.

![LabImage](../images/Screenshot_4.png)

Paso 12. Omite el paso de compartir el documento. 

Paso 13. Crea una segunda página con el título `Acuerdos de Nivel de Servicio (ANS) y Escalamiento de Bloqueos`, con el siguiente contenido. 

---

### 1. Objetivo y Alcance
Establecer los tiempos máximos de respuesta, validación documental y resolución de incidencias operativas y de proveedores en Fondo Horizonte, así como las reglas obligatorias de escalamiento cuando un entregable, factura o proceso normativo se encuentre bloqueado u observado. Esta política aplica a los equipos internos de Operaciones, Tecnología, Riesgo y PMO, y a todos los aliados BPO y proveedores tecnológicos externos.

### 2. Matriz de Acuerdos de Nivel de Servicio (ANS)

| Nivel de Prioridad | Tipo de Caso / Documentación | Tiempo Máximo de Primera Respuesta | Tiempo Máximo de Resolución / Subsanación |
| :--- | :--- | :--- | :--- |
| **Crítica** | Facturas retenidas por discrepancias de monto, fallas en entornos productivos o hallazgos regulatorios urgentes. | 2 horas hábiles | 8 horas hábiles |
| **Alta** | Validación de anexos de seguridad de la información, renovación de contratos próximos a vencer (< 15 días) o lotes de afiliaciones/traslados con soportes incompletos. | 4 horas hábiles | 24 horas hábiles |
| **Media** | Homologación de actas de entrega de proyectos, auditorías mensuales de métricas ANS o actualización de inventarios críticos. | 1 día hábil | 3 días hábiles |
| **Baja** | Consultas generales de proveedores, ajustes administrativos menores o solicitudes de documentación histórica. | 2 días hábiles | 5 días hábiles |

### 3. Reglas de Validación Documental y Causales de Bloqueo
Todo documento recibido en SharePoint (contratos, anexos técnicos, facturas, actas de recibo a satisfacción y formularios de afiliación) debe cumplir con los siguientes criterios antes de su aprobación:

- Legibilidad e integridad: No se aceptan archivos PDF o imágenes escaneadas con baja resolución, páginas cortadas, sellos ilegibles o ausencia de firmas autorizadas.

- Consistencia financiera: El valor facturado debe coincidir exactamente con la orden de compra aprobada y contar con el acta de recibo a satisfacción firmada por el líder técnico o de PMO.

- Cumplimiento de seguridad y riesgo: Todo proveedor BPO o tecnológico que procese información de afiliados debe tener vigente su Anexo de Seguridad de la Información y certificado de existencia con expedición no mayor a 30 días.

Si un documento incumple cualquiera de estas condiciones, debe marcarse en estado Bloqueado u Observado en el repositorio correspondiente y vincularse a una incidencia en Jira.

### 4. Protocolo de Escalamiento de Bloqueos
Cuando un ticket en Jira permanezca en estado Bloqueado o supere el 75 % del tiempo establecido en su ANS sin resolución, se deben ejecutar las siguientes acciones según el tipo de bloqueo:

#### 1. Bloqueo por documentación incompleta o ilegible (OCR / Revisión manual):

* Notificar al gestor del proveedor en un plazo máximo de 4 horas hábiles detallando los campos o folios faltantes.

* Si el proveedor no subsana el soporte dentro de las siguientes 24 horas hábiles, escalar al Coordinador de Operaciones y registrar alerta de incumplimiento de ANS.

#### 2. Bloqueo financiero o discrepancia en facturación:

* Retener el trámite de pago y asignar el ticket de Jira al analista de Control Financiero y al líder de PMO responsable de la orden de compra.

* Exigir nota crédito o factura corregida antes del cierre contable mensual.

#### 3. Bloqueo por riesgo normativo, seguridad de la información o vencimiento contractual:

* Escalar de inmediato al Oficial de Cumplimiento y Riesgo Operativo cuando falte menos de 15 días calendario para el vencimiento de un contrato crítico o cuando exista un hallazgo de auditoría interna sin plan de acción aprobado.

* Ningún proveedor puede iniciar o continuar operaciones sin el visto bueno formal de Seguridad de la Información.

### 5. Trazabilidad y Cierre de Incidencias

- Toda gestión realizada sobre un bloqueo debe quedar documentada en los comentarios del ticket correspondiente en Jira, indicando fecha, responsable y evidencia adjunta en SharePoint.

- Para cerrar un ticket de prioridad Crítica o Alta, es obligatorio verificar que el documento corregido se encuentre cargado en la biblioteca oficial de SharePoint y que la validación haya sido aprobada por el área correspondiente.

---

El documento debería tener este aspecto:

![LabImage](../images/Screenshot_5.png)

Paso 14. Haz clic en **Publicar**.

Paso 15. En tu navegador ingresa a `https://id.atlassian.com/manage-profile/security/api-tokens`

Paso 16. En esta página Haz clic en **Crear Token de API**.

Paso 17. Agrega un nombre único y guarda la clave.

> ⚠️ **Guarda la API Key** en un bloc de notas, si cierras la página después no podrás recuperarla. 

![LabImage](../images/Screenshot_6.png)

Paso 18. Ingresa a Sharepoint (https://TU-TENANT.sharepoint.com/).

Paso 19. Crea o reutiliza un Team Site de ejemplo.

Paso 20. Dentro de sitio, crea un **Document library** con el nombre `Gestión Documental`.

Paso 21. Crea tres carpetas principales para enrutar los archivos del Ejercicio 2:

* `01_Documentos_Entrantes` (carpeta vigilada por el disparador del flujo OCR).

* `02_Aprobados_y_Contratos` (destino de documentos válidos y base de conocimiento del agente).

* `03_Observados_Revision_Manual` (destino de documentos ilegibles, incompletos o con discrepancias).

Paso 22. En el sitio, haz clic en **+ Nuevo** > **Lista** > **Lista en blanco**, nómbrala `Seguimiento_Entregables` y agrega estas columnas para alimentar tanto al agente como al panel HTML:

- `Title` (Texto — renombrar a Documento / Entregable).

- `Proveedor` (Texto de una línea).

- `TipoDocumento` (Elección: Factura, Contrato, Anexo Seguridad, Acta Entrega, Soporte Afiliación).

- `Monto` (Moneda).

- `Estado` (Elección: Pendiente OCR, Aprobado, Observado, Bloqueado).

- `TicketJira` (Texto de una línea, ej. KAN-2).

- `Observaciones` (Varias líneas de texto).

Paso 23. Agrega estos registros de ejemplo:

| Documento / Entregable (`Title`) | Proveedor (`Proveedor`) | Tipo de Documento (`TipoDocumento`) | Monto (`Monto`) | Estado (`Estado`) | Ticket Jira (`TicketJira`) | Observaciones (`Observaciones`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Factura #FAC-8921 – Servicios Cloud & Soporte (Noviembre) | Servicios Cloud & Soporte Andina S.A.S. | Factura | 54200000 | Bloqueado | KAN-2 | Valor facturado supera el monto fijo mensual aprobado en contrato CT-2026-014 ($48.500.000 COP + IVA) y presenta sello ilegible en acta de recibo. |
| Anexo Seguridad Información – ANX-SEG-2026-07 | BPO Andes Gestión Documental S.A.S. | Anexo Seguridad | 0 | Aprobado | KAN-1 | Validado cumplimiento de ISO 27001, cifrado AES-256 y cláusulas Ley 1581. Habilitado para operación en producción hasta marzo de 2027. |
| Lote Traslados y Afiliaciones – Corte Semanal #48 | BPO Andes Gestión Documental S.A.S. | Soporte Afiliación | 12800000 | Observado | KAN-3 | 14 formularios de afiliación con páginas faltantes y baja resolución en lectura OCR; pendiente subsanación por parte del proveedor. |
| Contrato Marco Auditoría Externa – CM-2025-088 | Firma Auditora Externa & Riesgo S.A.S. | Contrato | 36000000 | Bloqueado | KAN-5 | Próximo a vencer en 10 días hábiles; falta visto bueno de Riesgo Operativo y carga del Certificado de Existencia actualizado (< 30 días). |
| Acta de Entrega ACT-PMO-2026-039 – Módulo Cesantías | Soluciones Digitales FinTech Colombia S.A.S. | Acta Entrega | 72000000 | Pendiente OCR | KAN-7 | Entregable Hito 3 (OC-2026-9044) radicado para verificación final de alcance funcional y cierre de hito en PMO. |

Paso 24. Ahora, dirígete a la biblioteca **Gestión Documental** y en la carpeta **02_Aprobados_y_Contratos** carga los documentos: **CT-2026-014_Contrato_Servicios_Cloud_Soporte.docx** y **ANX-SEG-2026-07_Anexo_Seguridad_BPO_Andes.docx** que se encuentran en el repositorio actual.

### Tarea 2. Construir el agente en Copilot Studio

Paso 1. Ingresar a `https://copilotstudio.microsoft.com/`.

Paso 2. Haz clic en Crear / Nuevo agente (o Crear un agente en blanco).

Paso 3. Configura los datos principales del agente:

- **Nombre:** Agente Gobernanza y Entrega - Fondo Horizonte

- **Instrucciones:**

```text
Eres el Agente de Gobernanza y Entrega de Fondo Horizonte. Tu función es apoyar a los equipos de Operaciones, Tecnología, Riesgo, Cumplimiento y PMO en la consulta, validación y seguimiento de contratos, anexos técnicos, entregables, incidencias y políticas operativas.

Fuentes de conocimiento y herramientas disponibles:

1. SharePoint (carpeta 02_Aprobados_y_Contratos y lista Seguimiento_Entregables):
   - Consulta contratos vigentes (como CT-2026-014), anexos de seguridad (como ANX-SEG-2026-07), actas de entrega (como ACT-PMO-2026-039) y los registros de seguimiento (montos, estados, proveedores y claves de Jira).

2. Jira (Proyecto Fondo Horizonte – Clave KAN):
   - Usa "Obtener lista de incidencias" para buscar tickets activos, bloqueados o asociados a una factura, proveedor o entregable.
   - Usa "Obtener incidencia en función de la clave (V2)" cuando ya conozcas la clave del ticket (por ejemplo, KAN-2 o KAN-5) y necesites inspeccionar su detalle completo, prioridad y descripción.
   - Usa "Crear una nueva incidencia" cuando detectes incumplimientos, discrepancias financieras, soportes incompletos o riesgos contractuales que aún no tengan un ticket abierto en el proyecto KAN.
   - Usa "Agregar comentario" para registrar trazabilidad, hallazgos de validación cruzada o alertas de escalamiento dentro de un ticket existente.

3. Confluence (Políticas Operativas y ANS):
   - Sigue siempre esta secuencia para consultar documentación normativa:
     a) Ejecuta "Obtener espacios" para identificar el spaceId del espacio operativo de Fondo Horizonte.
     b) Ejecuta "Obtener páginas dentro de un espacio" con ese spaceId para localizar la página "Acuerdos de Nivel de Servicio (ANS) y Escalamiento de Bloqueos" (u otras políticas) y obtener su pageId.
     c) Ejecuta "Obtener contenido y detalles de la página" con ese pageId para leer los tiempos máximos de ANS, reglas de validación documental y protocolos de escalamiento.

Reglas de operación y cruce de información:
- Cruza siempre SharePoint, Jira y Confluence antes de emitir un diagnóstico sobre facturas observadas, cumplimiento de ANS, seguridad de la información, vencimientos contractuales o cierre de entregables.
- Si detectas una discrepancia de monto frente al contrato aprobado, un soporte ilegible o incompleto, un contrato próximo a vencer (< 15 días) o un ticket bloqueado fuera de ANS, señala explícitamente el hallazgo, el nivel de prioridad aplicable según Confluence y los pasos exactos de escalamiento.
- Gobernanza de escritura en Jira: Antes de ejecutar "Crear una nueva incidencia" o "Agregar comentario", presenta al usuario un resumen claro de la acción (proyecto KAN, título/comentario, prioridad y justificación). Ejecuta la herramienta inmediatamente si el usuario ya lo solicitó de forma explícita o una vez que confirme, y devuelve la clave del ticket creado o actualizado.
- Responde siempre en español, de manera estructurada, profesional y concisa, citando los códigos exactos de documentos en SharePoint, títulos de páginas de Confluence y claves de tickets de Jira. Si un dato no aparece en las herramientas conectadas, indícalo sin asumirlo.
```

Paso 4. Agregar conocimiento. Seleccionar **Sharepoint**.

Paso 5. Pega la URL de la carpeta 02_Aprobados_y_Contratos (o de la biblioteca/sitio Operaciones y Proveedores - Fondo Horizonte que creaste), agrégala y haz clic en el botón **Agregar al agente**.

Paso 6. Como Jira y Confluence son servicios de Atlassian, se integran mediante conectores/herramientas en Copilot Studio (o mediante flujos de Power Automate invocados como herramientas del agente).

Agrega una Herramienta, Selecciona **Jira**.

Paso 7. Abre todas las acciones que puedes hacer con Jira.

Paso 8. Selecciona **Obtener lista de incidencias** y luego **Agregar**: 

![LabImage](../images/Screenshot_7.png)

Paso 9. Aparece un mensaje en el costado inferior derecho: **...Aún no está conectado**, haz clic en el vínculo **Conectar herramienta**.

Paso 10. En **Conexión** selecciona **Create new connection**.

![LabImage](../images/Screenshot_8.png)

Paso 11. Configura la conexión de la siguiente manera:

* **Nombre:** Un nombre genérico para la conexión de Jira
* **Tipo de autenticación:** `Token de API`
* **Nombre de usuario o correo electrónico:** Tu correo de Jira usado en la tarea 1.
* **Token de API:** La clave que guardaste en el paso 17 de la tarea 1.
* **Instancia de Jira:** La URL está compuesta por el nombre del sitio que agregaste en la tarea 3 de la tarea 1 + .atlassian.net (`https://NOMBRE-DE-TU-SITIO.atlassian.net`)

![LabImage](../images/Screenshot_8.png)

Finalmente haz clic en **Create**

Paso 12. En autenticación selecciona **Cuenta compartida**, y luego en listo. 

Paso 13. Ahora haz lo mismo con cada una de las siguientes acciones para la herramienta Jira: (Como ya configuraste antes la conexión, no tendrás que volver a hacerlo)

* Obtener incidencia en función de la clave (V2)
* Crear una nueva incidencia (V3)
* Agregar comentario (V2)

Paso 14. Ya tenemos listas las acciones de la herramienta Jira, ahora, pasemos a **Confluence**. Repite los pasos anteriores, pero ahora seleccionando **Confluence** como herramienta, y las siguientes acciones:

* Obtener espacios
* Obtener páginas dentro de un espacio
* Obtener contenido y metadatos de la página

En esta ocasión la conexión se crea de una forma más sencilla, dado que el método de autenticación es por Login, sólo tendrás que aceptar y ya. 

Paso 15. Prueba el agente para validar el funcionamiento por cada servicio:

#### SharePoint — Validar el contrato aprobado frente al cobro:

**Prompt:** `Revisa en SharePoint el contrato CT-2026-014 y el registro de la Factura #FAC-8921 en Seguimiento_Entregables. ¿Cuál es el valor mensual aprobado, cuánto se facturó y cuál es la diferencia?`

**Resultado esperado:** El agente lee el documento de SharePoint ($48.500.000 COP + IVA en OC-2026-8921) y detecta el sobrecosto frente a los $54.200.000 registrados para #FAC-8921.

#### Confluence — Consultar la política de ANS y escalamiento aplicable:

**Prompt:** `Consulta en Confluence la página 'Acuerdos de Nivel de Servicio (ANS) y Escalamiento de Bloqueos' e indícame qué prioridad, tiempos máximos y protocolo de escalamiento aplican a un bloqueo financiero por discrepancia de monto.`

**Resultado esperado:** El agente encadena las 3 herramientas de lectura de Confluence y responde que aplica prioridad Crítica (2 horas de primera respuesta / 8 horas de resolución) y retención de pago con escalamiento a Control Financiero y PMO.

#### Jira — Registrar el hallazgo y escalamiento en el ticket activo:

**Prompt:** `Busca el ticket de la Factura #FAC-8921 en el proyecto KAN de Jira y agrega un comentario dejando trazabilidad de la discrepancia de monto frente al contrato CT-2026-014 y del escalamiento según el ANS de Confluence.`

**Resultado esperado:** El agente ubica el ticket (KAN-2), te muestra el resumen de la acción de escritura y, tras confirmar, ejecuta Agregar comentario dejando la evidencia directamente en Jira.

¡Felicitaciones! 🎉🎊🥳 Terminaste el laboratorio. 
