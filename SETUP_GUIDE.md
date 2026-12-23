# Setup Guide General

## Desarrollo de Agentes Autónomos con Microsoft Copilot Studio

| Control documental | Información |
|---|---|
| Clave del curso | COP_STDIO_AGENT_AUTO_LD MSV (Priv) |
| Versión del documento | 0.2 |
| Estado | BORRADOR |
| Instructor responsable | [NOMBRE] |
| Fecha de elaboración | 2026-12-23 |
| Fecha de última validación | [AAAA-MM-DD] |
| Repositorio de laboratorios | https://github.com/Netec-Mx/COP_STDIO_AGENT_AUTO_LD-MSV-Priv- |
| Alcance revisado | [Práctica 1](Capitulo01/Lab01.md), [Práctica 2](Capitulo02/Lab02.md) y [Práctica 3](Capitulo03/Lab03.md) (240 minutos, 100 % práctica) |
| Modalidad del entorno | WEB: Microsoft 365, Copilot Studio, Jira Cloud y Confluence Cloud |

> **Instrucciones para el instructor — eliminar antes de entregar:** completar los campos entre corchetes y ejecutar las comprobaciones de la sección *Validación del Entorno* con una cuenta equivalente a la del participante. No registrar contraseñas, tokens de API ni secretos en este documento.

# Objetivo

Preparar lo que cada participante necesita para realizar las tres prácticas del caso **Fondo Horizonte**: acceso a Copilot Studio, un sitio de SharePoint, Microsoft Teams y una cuenta de Atlassian con Jira y Confluence.

El entorno está listo cuando el participante puede crear un agente y un flujo de trabajo (*Workflow*) en Copilot Studio, conectarlos con SharePoint, Jira y Confluence, y recibir una solicitud de aprobación en Teams.

La preparación **no** incluye crear los tickets, las páginas de Confluence, la lista, las carpetas, el agente ni los flujos: los construye el participante durante las prácticas.

# Requisitos de Hardware

| Recurso | Mínimo requerido | Recomendado | Observaciones |
|---|---|---|---|
| Procesador | Doble núcleo, 64 bits | Cuatro núcleos | Todo el trabajo se realiza en el navegador |
| Memoria RAM | 8 GB | 16 GB | Varias pestañas abiertas: Copilot Studio, SharePoint, Jira, Confluence y Teams |
| Espacio libre | 1 GB | 2 GB | Documentos de las prácticas |
| Pantalla | 1366 × 768 | 1920 × 1080 o dos monitores | El diseñador de flujos requiere espacio horizontal |
| Conectividad | 10 Mbps estables | 20 Mbps | Servicios en la nube durante 4 horas |

# Sistemas Operativos Compatibles

| Sistema operativo | Edición y versión | Condición |
|---|---|---|
| Windows | 10 u 11 con soporte vigente | Plataforma de referencia del curso |
| macOS | Versiones con soporte vigente | Compatible con Edge o Chrome actualizados |

# Software Requerido

| Componente | Versión requerida | Obligatorio u opcional | Uso |
|---|---|---|---|
| Microsoft Edge o Google Chrome | Versión actual, con ventanas emergentes permitidas | Obligatorio | Todos los servicios y la página `index.html` de la Práctica 3 |
| Microsoft Teams | Web o escritorio | Obligatorio | Responder la revisión humana de la Práctica 2 |
| Editor de texto (Bloc de notas o similar) | Cualquiera | Obligatorio | Guardar temporalmente el token de API de Atlassian |

No se requiere instalar Python, Visual Studio Code ni un servidor web: `index.html` se abre con doble clic. Tampoco se necesita un registro de aplicación en Microsoft Entra ID.

# Herramientas y Dependencias

## Licencias, cuentas y permisos

| Recurso o servicio | Licencia o suscripción | Cuenta o rol del participante | Responsable de habilitación |
|---|---|---|---|
| Microsoft 365 | Licencia con SharePoint Online y Teams | Cuenta laboral del curso, con MFA configurado | Netec / organización cliente |
| Copilot Studio | Licencia que permita crear agentes y **publicar flujos de trabajo** | Creador en el entorno (**Environment Maker**) | Administrador de Power Platform |
| Copilot Credits | Capacidad asignada al entorno. Los flujos consumen créditos en cada ejecución, incluidas las de prueba; sin créditos, las ejecuciones se bloquean | — | Administrador de Power Platform |
| Conector de Jira | Conector **premium** | Cada participante crea su conexión: con token de API **no se puede compartir** | Netec / organización cliente |
| Conector de Confluence | Conector estándar | Inicio de sesión con la cuenta de Atlassian | — |
| SharePoint Online | Incluido en Microsoft 365 | Permiso para crear un sitio de grupo, o **propietario** de un sitio ya creado | Instructor |
| Atlassian (Jira y Confluence) | Jira Cloud y prueba de Confluence de 14 días | Administrador de su propio sitio de Atlassian | Participante, con un correo corporativo |

> **Correo para Atlassian:** la Práctica 1 pide registrarse con un correo corporativo. El participante debe poder **recibir** mensajes en ese buzón para confirmar la cuenta.

# Instalación y Configuración

## 1. Copilot Studio y Power Platform

1. Crear o seleccionar un entorno de capacitación con Dataverse, no productivo. Registrar su nombre: [NOMBRE DEL ENTORNO].
2. Asignar a cada participante el rol **Environment Maker**.
3. Asignar Copilot Credits al entorno en el [centro de administración de Power Platform](https://admin.powerplatform.microsoft.com).
4. Revisar las directivas de datos (DLP): SharePoint, Jira, Confluence y la revisión humana por Teams deben poder usarse juntos.
5. Con una cuenta de participante, comprobar en [Copilot Studio](https://copilotstudio.microsoft.com) que se puede crear un agente y agregarle una herramienta de tipo **Workflow**.
6. Comprobar que en el diseñador del flujo aparecen los bloques **Extract**, **Variable**, **If/Else** y **Human review**, y los conectores de SharePoint y Jira. Son indispensables para la Práctica 2.

## 2. SharePoint

1. Decidir quién crea el sitio de prácticas:
   - **Opción A:** el participante crea su sitio de grupo durante la Práctica 1. Confirmar que el inquilino lo permite.
   - **Opción B:** el instructor crea un sitio por participante (por ejemplo, `FondoHorizonte_[INICIALES]`) y lo asigna como propietario.
2. Usar un sitio por participante. Las tres prácticas emplean siempre los mismos nombres de biblioteca y lista, por lo que se mezclarían en un sitio compartido.
3. Comprobar que se pueden crear bibliotecas, carpetas y listas con columnas de tipo elección y moneda.

## 3. Microsoft Teams

1. Comprobar que cada participante abre Teams con la misma cuenta que usa en Copilot Studio.
2. Verificar que las directivas de aplicaciones de Teams permiten recibir las solicitudes de revisión humana de los flujos.

## 4. Atlassian: Jira y Confluence

1. Confirmar que la red del aula permite registrarse en https://www.atlassian.com/try/cloud/signup.
2. Informar a los participantes que crearán su propio sitio en la Práctica 1. Si ya tienen Jira y Confluence, pueden usarlos.
3. No activar la prueba de Confluence con mucha anticipación: dura **14 días**.
4. Confirmar que la cuenta puede crear tokens en https://id.atlassian.com/manage-profile/security/api-tokens. En cuentas administradas por una organización, esta opción puede estar bloqueada.

# Configuración Base para los Laboratorios

Nombres que usan las prácticas. El participante crea todos los elementos, salvo el sitio si se eligió la opción B.

| Elemento | Nombre | Se crea en |
|---|---|---|
| Sitio de SharePoint | `FondoHorizonte` o el asignado | Práctica 1, o antes con la opción B |
| Biblioteca | `Gestión Documental` | Práctica 1 |
| Carpetas | `01_Documentos_Entrantes`, `02_Aprobados_y_Contratos` y `03_Observados_Revision_Manual` | Práctica 1 |
| Lista | `Seguimiento_Entregables` | Práctica 1 |
| Espacio de Jira | `Fondo Horizonte`, clave `KAN` | Práctica 1 |
| Página de Confluence | `Acuerdos de Nivel de Servicio (ANS) y Escalamiento de Bloqueos` | Práctica 1 |
| Agente | `Agente Gobernanza y Entrega - Fondo Horizonte` | Práctica 1 |
| Flujo de validación | `Validador OCR` | Práctica 2 |
| Flujo de consulta | `Consultar Seguimiento Entregables` | Práctica 3 |

> **Claves de Jira:** las prácticas identifican el ticket de la factura FAC-8921 como `KAN-2`. Jira numera los tickets en orden de creación y puede incluir ejemplos propios, así que la clave real puede ser otra. Cada participante debe anotar la suya y usarla en la lista `Seguimiento_Entregables`, en el flujo y en los mensajes al agente.

## Materiales del repositorio

| Práctica | Archivo | Uso |
|---|---|---|
| 1 | [CT-2026-014_Contrato_Servicios_Cloud_Soporte.docx](Capitulo01/recursos/CT-2026-014_Contrato_Servicios_Cloud_Soporte.docx) | Contrato que consulta el agente |
| 1 | [ANX-SEG-2026-07_Anexo_Seguridad_BPO_Andes.docx](Capitulo01/recursos/ANX-SEG-2026-07_Anexo_Seguridad_BPO_Andes.docx) | Anexo de seguridad que consulta el agente |
| 2 | [Factura Electrónica FAC-8921 (PDF)](https://github.com/Netec-Mx/COP_STDIO_AGENT_AUTO_LD-MSV-Priv-/tree/main/Capitulo02/recursos/documentos) | Factura que procesa el flujo |
| 3 | [index.html](https://github.com/Netec-Mx/COP_STDIO_AGENT_AUTO_LD-MSV-Priv-/blob/main/Capitulo03/resources/index.html) | Interfaz de referencia para contrastar resultados |

# Servicios Externos Requeridos

| Servicio | URL | Uso |
|---|---|---|
| Copilot Studio | https://copilotstudio.microsoft.com | Agente y flujos |
| Power Automate | https://make.powerautomate.com | Revisión de conexiones y ejecuciones |
| SharePoint Online | https://[TENANT].sharepoint.com | Biblioteca y lista |
| Microsoft Teams | https://teams.microsoft.com | Revisión humana |
| Registro de Atlassian | https://www.atlassian.com/try/cloud/signup | Alta de Jira y Confluence |
| Jira y Confluence Cloud | https://[SITIO].atlassian.net | Tickets y políticas |
| Cuenta de Atlassian | https://id.atlassian.com | Token de API |
| Inicio de sesión de Microsoft | https://login.microsoftonline.com | Autenticación |

La red debe permitir tráfico HTTPS saliente (TCP 443) hacia estos servicios.

# Validación del Entorno

Realizar las pruebas con una cuenta de participante, en un equipo y una red equivalentes a los de la clase. Eliminar al terminar los elementos temporales.

| ID | Componente | Procedimiento | Resultado esperado |
|---|---|---|---|
| V-01 | Copilot Studio | Crear un agente temporal y enviarle un mensaje en **Probar** | El agente responde |
| V-02 | SharePoint | Crear una biblioteca y una lista temporales con una columna de elección y una de moneda | Se crean sin errores de permisos |
| V-03 | Conocimiento | Agregar una carpeta de SharePoint con un documento al agente temporal y preguntar por su contenido | Responde con datos del documento |
| V-04 | Jira | Agregar la herramienta **Obtener lista de incidencias** y crear la conexión con token de API | Devuelve los tickets del sitio |
| V-05 | Confluence | Agregar la herramienta **Obtener espacios** e iniciar sesión | Devuelve los espacios del sitio |
| V-06 | Flujo con extracción | Crear un flujo temporal con **SharePoint - Get file content** y **Extract**, usando la factura del curso | Extrae el número de factura y el subtotal |
| V-07 | Revisión humana | Agregar **Human review** con canal Teams, asignarla a la misma cuenta y ejecutar | La solicitud llega a Teams y el flujo continúa al responder |
| V-08 | Publicación | Guardar y publicar el flujo temporal | Se publica sin avisos de licencia ni de capacidad |

**Criterio de entorno listo:** V-01 a V-08 aprobadas con una cuenta de participante.

# Comandos de Verificación

Comprobar la conectividad desde Windows PowerShell:

```powershell
'copilotstudio.microsoft.com','make.powerautomate.com','teams.microsoft.com','login.microsoftonline.com','www.atlassian.com','id.atlassian.com' | ForEach-Object { Test-NetConnection $_ -Port 443 | Select-Object ComputerName, TcpTestSucceeded }
```

**Resultado esperado:** `TcpTestSucceeded` es `True` en todos los servicios. Si la red usa un proxy, la prueba puede fallar aunque el navegador funcione; en ese caso, confirmar el acceso iniciando sesión en cada portal.

# Troubleshooting

| Síntoma | Causa probable | Corrección |
|---|---|---|
| No aparecen **Extract** o **Human review** | El entorno o la experiencia de Copilot Studio no incluye esos bloques | Probar con otro entorno del inquilino y consultar al administrador de Power Platform antes del curso |
| Las ejecuciones del flujo se bloquean | El entorno no tiene Copilot Credits disponibles | Asignar créditos en el centro de administración de Power Platform |
| Error de licencia al usar Jira | Es un conector premium | Asignar una licencia que permita conectores premium |
| La conexión de Jira falla | Correo, token o URL incorrectos | Usar el correo de Atlassian, el token vigente y la URL `https://[SITIO].atlassian.net` |
| Un conector aparece bloqueado | Directiva de datos (DLP) | Solicitar al administrador que revise la directiva del entorno |
| El agente no encuentra documentos de SharePoint | Falta permiso de lectura o está activa la búsqueda restringida de SharePoint | Verificar los permisos del participante y la configuración del inquilino |
| La aprobación no llega a Teams | Cuenta distinta o directiva de aplicaciones de Teams | Usar la misma cuenta en ambos servicios y revisar la directiva |
| Confluence deja de estar disponible | Terminó la prueba de 14 días | Activar un plan o usar otro sitio de Atlassian |

# Checklist Final

- [ ] Cada participante inicia sesión en Copilot Studio, SharePoint y Teams con la misma cuenta.
- [ ] El entorno tiene Dataverse, Copilot Credits y participantes con rol Environment Maker.
- [ ] La licencia permite conectores premium y publicar flujos de trabajo.
- [ ] Los bloques **Extract** y **Human review** están disponibles.
- [ ] Las directivas de datos permiten usar juntos SharePoint, Jira, Confluence y Teams.
- [ ] Cada participante puede crear un sitio de SharePoint o ya es propietario de uno.
- [ ] Cada participante puede registrarse en Atlassian y crear un token de API.
- [ ] Los materiales de las tres prácticas se pueden descargar.
- [ ] Validaciones V-01 a V-08 completadas y elementos temporales eliminados.

# Al terminar el curso

1. Revocar el token de API en https://id.atlassian.com/manage-profile/security/api-tokens y borrar la copia guardada en el editor de texto.
2. Eliminar las conexiones de Jira y Confluence creadas para el curso.
3. Cancelar la prueba de Confluence si no se seguirá usando.

# Resumen

Cada participante usa su propia cuenta de Microsoft 365, su sitio de SharePoint y su sitio de Atlassian. Con ellos construye el agente de Fondo Horizonte (Práctica 1, 90 min), el flujo que valida facturas con OCR y revisión humana (Práctica 2, 90 min) y la vista HTML de los datos de SharePoint (Práctica 3, 60 min). Cada práctica usa lo creado en la anterior.

## Registro de validación

| Fecha | Responsable | Entorno probado | Resultado | Limitaciones o acciones pendientes |
|---|---|---|---|---|
| [AAAA-MM-DD] | [NOMBRE] | [INQUILINO / ENTORNO] | [APTO / NO APTO] | [DETALLE O NINGUNA] |

## Referencias oficiales

| Documento | URL |
|---|---|
| Flujos de trabajo de Copilot Studio | https://learn.microsoft.com/en-us/microsoft-copilot-studio/workflows-experience/flows-overview |
| Bloque Extract | https://learn.microsoft.com/en-us/microsoft-copilot-studio/workflows-experience/extract-node-workflow |
| Revisión humana en flujos de trabajo | https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/workflows-human-in-the-loop |
| Consumo de Copilot Credits | https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management |
| SharePoint como fuente de conocimiento | https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-sharepoint |
| Conector de Jira | https://learn.microsoft.com/en-us/connectors/jira/ |
| Conector de Confluence | https://learn.microsoft.com/en-us/connectors/confluence/ |
