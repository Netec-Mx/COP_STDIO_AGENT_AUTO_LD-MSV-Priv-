# Setup Guide General

## Desarrollo de Agentes Autónomos con Microsoft Copilot Studio

| Control documental | Información |
|---|---|
| Clave del curso | COP_STDIO_AGENT_AUTO_LD MSV (Priv) |
| Versión del documento | 0.1 |
| Estado | BORRADOR |
| Instructor responsable | [NOMBRE] |
| Fecha de elaboración | 2026-11-30 |
| Fecha de última validación | [AAAA-MM-DD] |
| Repositorio de laboratorios | https://github.com/Netec-Mx/COP_STDIO_AGENT_AUTO_LD-MSV-Priv- |
| Alcance revisado | 3 prácticas (240 minutos, 100 % práctica), README principal y este documento |
| Modalidad del entorno | WEB: Microsoft 365, Power Platform, Jira Cloud y Confluence Cloud; equipo local para la interfaz HTML |

> **Instrucciones para el instructor — eliminar antes de entregar:** completar los campos entre corchetes y validar con una cuenta equivalente a la del participante las comprobaciones de la sección *Validación del Entorno*. No registrar contraseñas, tokens de API ni secretos en este documento.

# Objetivo

Contar, para cada participante, con acceso a un entorno de Power Platform con Copilot Studio, agent flows y AI Builder; a un sitio de SharePoint del caso **Nexa Servicios Industriales**; a un proyecto de Jira y un espacio de Confluence con contenido precargado; a conexiones de Jira y Confluence utilizables desde los flujos; y a un registro de aplicación de Microsoft Entra ID para la interfaz HTML. El entorno está listo cuando el participante puede crear un agente con **Build with standard orchestration**, ejecutar un agent flow con SharePoint, Jira, Confluence y AI Builder, y leer la lista desde la interfaz HTML.

# Requisitos de Hardware

| Recurso | Mínimo requerido | Recomendado | Observaciones |
|---|---|---|---|
| Procesador | Doble núcleo, 64 bits | Cuatro núcleos | El trabajo principal se realiza en el navegador |
| Memoria RAM | 8 GB | 16 GB | Varias pestañas de Copilot Studio y Power Automate |
| Espacio libre | 2 GB | 5 GB | Archivos de práctica y Python o Visual Studio Code |
| Pantalla | 1366 × 768 | 1920 × 1080 o dos monitores | El diseñador de flujos requiere espacio horizontal |
| Conectividad | 10 Mbps estables | 20 Mbps | Servicios en la nube durante 4 horas |

# Sistemas Operativos Compatibles

| Sistema operativo | Edición y versión | Arquitectura | Condición de soporte o validación |
|---|---|---|---|
| Windows | 10 o 11 con soporte vigente | x64 | Plataforma de referencia del curso |
| macOS | Versiones con soporte vigente | x64 / ARM | Compatible según fabricante |

# Software Requerido

| Componente | Edición y versión requerida | Obligatorio u opcional | Fuente oficial |
|---|---|---|---|
| Microsoft Edge o Google Chrome | Versión actual, con ventanas emergentes permitidas para `localhost` y `login.microsoftonline.com` | Obligatorio | https://www.microsoft.com/es-es/edge |
| Microsoft Copilot Studio | Servicio administrado | Obligatorio | https://copilotstudio.microsoft.com |
| Power Automate | Servicio administrado | Obligatorio | https://make.powerautomate.com |
| Python 3 | 3.10 o superior (para `python -m http.server`) | Obligatorio si no se usa Live Server | https://www.python.org/downloads/ |
| Visual Studio Code | Versión actual, con extensión Live Server opcional | Recomendado | https://code.visualstudio.com/ |

# Herramientas y Dependencias

## Licencias, cuentas y permisos

| Recurso o servicio | Licencia o suscripción | Cuenta o rol requerido | Responsable de habilitación |
|---|---|---|---|
| Copilot Studio | Licencia de Copilot Studio (o de usuario) en el inquilino, con mensajes disponibles | Creador en el entorno | Netec / organización cliente |
| Entorno de Power Platform `Nexa-Curso` | Entorno con Dataverse | Rol **Environment Maker** para cada participante | Administrador de Power Platform |
| AI Builder | Capacidad (créditos) asignada al entorno `Nexa-Curso` | — | Administrador de Power Platform |
| Conectores premium (Jira, Confluence) | Licencia de Power Automate o Copilot Studio que permita conectores premium | — | Netec / organización cliente |
| SharePoint Online | Microsoft 365 | Miembro (edición) del sitio `NexaOperaciones` | Instructor |
| Jira Cloud | Sitio de Jira del curso | Usuario con permiso de crear incidencias en el proyecto `SOP` | Instructor |
| Confluence Cloud | Sitio de Confluence del curso | Lectura del espacio `NEXAOPS` | Instructor |
| Microsoft Entra ID | Registro de aplicación SPA | Consentimiento de administrador para `Sites.Read.All` (delegado) | Administrador de Entra ID |

Las credenciales y los tokens de API de Jira/Confluence se configuran solo en las conexiones del entorno; no se entregan a los participantes ni se publican en el repositorio.

# Instalación y Configuración

## 1. Entorno de Power Platform y Copilot Studio

1. Crear el entorno `Nexa-Curso` (con Dataverse) en la región del inquilino.
2. Asignar a cada participante el rol **Environment Maker**.
3. Asignar capacidad de AI Builder al entorno.
4. Comprobar con una cuenta de participante que en **Crear > Otra forma de crear** aparece **Build with standard orchestration** (modalidad obligatoria del temario).

## 2. SharePoint

1. Crear el sitio de grupo `NexaOperaciones` y agregar a los participantes como miembros.
2. Comprobar que los participantes pueden crear listas desde CSV y bibliotecas de documentos.
3. Los participantes crean su propia lista `Solicitudes_[INICIALES]` a partir de [Solicitudes_Plantilla.csv](Capitulo01/recursos/Solicitudes_Plantilla.csv) y su biblioteca `Entrada_[INICIALES]`.

## 3. Jira y Confluence

1. En Jira Cloud, crear el proyecto `SOP` y anotar el tipo de incidencia disponible (por ejemplo, `Task`).
2. En Confluence Cloud, crear el espacio **Nexa Operaciones** (clave `NEXAOPS`) con las páginas PRC-01, PRC-02 y PRC-03 de [Confluence_Base_Conocimiento.md](Capitulo01/recursos/Confluence_Base_Conocimiento.md).
3. Generar un token de API de Atlassian para una cuenta de servicio del curso.
4. En el entorno `Nexa-Curso`, crear las conexiones de **Jira** y **Confluence** con esa cuenta y compartirlas con los participantes (o indicar el procedimiento para que cada participante cree la suya sin exponer el token).

## 4. Registro de aplicación para la interfaz HTML

1. En Microsoft Entra ID, **Registros de aplicaciones > Nuevo registro**: nombre `Nexa Tablero HTML`, cuentas de este directorio.
2. En **Autenticación**, agregar la plataforma **Aplicación de página única (SPA)** con el URI de redirección `http://localhost:8080/`.
3. En **Permisos de API**, agregar Microsoft Graph delegado `Sites.Read.All` y otorgar consentimiento de administrador.
4. Entregar a los participantes el **Id. de aplicación (cliente)** y el **Id. de directorio (inquilino)**. No se crea ningún secreto de cliente.

# Configuración Base para los Laboratorios

| Parámetro | Valor o convención | Observaciones |
|---|---|---|
| Entorno | `Nexa-Curso` | Seleccionarlo en Copilot Studio y Power Automate |
| Sitio de SharePoint | `/sites/NexaOperaciones` | Compartido por todos los participantes |
| Lista por participante | `Solicitudes_[INICIALES]` | Columnas: Title, Cliente, Prioridad, Estado, Origen, ClaveJira, Folio, Monto (número) |
| Biblioteca por participante | `Entrada_[INICIALES]` | Documentos de la Práctica 2 |
| Agente por participante | `Agente Operaciones Nexa [INICIALES]` | Creado con **Build with standard orchestration** |
| Proyecto Jira / espacio Confluence | `SOP` / `NEXAOPS` | Compartidos |
| Puerto de la interfaz HTML | `8080` | Debe coincidir con el URI de redirección |

## Correcciones de coherencia

| Punto a validar | Configuración unificada | Acción si difiere |
|---|---|---|
| Activación automática con orquestación estándar | Se implementa con un agent flow con desencadenador de SharePoint (*Cuando se crea un elemento*) | Si el inquilino no permite ese desencadenador en agent flows, crear el mismo flujo como flujo de nube en Power Automate |
| Acciones del conector Confluence | Listar páginas de un espacio y obtener el contenido de una página | Registrar el nombre exacto de las acciones disponibles y actualizar la Tarea 4 de la Práctica 1 |
| Nombres de menús de Copilot Studio | Servicio en actualización continua | Validar la semana del curso y registrar cambios |

# Servicios Externos Requeridos

| Servicio | URL o endpoint | Uso |
|---|---|---|
| Copilot Studio | https://copilotstudio.microsoft.com | Agente y agent flows |
| Power Automate | https://make.powerautomate.com | Revisión de flujos y ejecuciones |
| SharePoint Online | https://[TENANT].sharepoint.com | Lista y biblioteca |
| Jira Cloud | https://[SITIO].atlassian.net | Incidencias |
| Confluence Cloud | https://[SITIO].atlassian.net/wiki | Procedimientos |
| Microsoft Graph | https://graph.microsoft.com | Interfaz HTML |
| Inicio de sesión de Microsoft | https://login.microsoftonline.com | MSAL |
| CDN de MSAL | https://alcdn.msauth.net | Librería MSAL Browser 2.38.3 |

# Validación del Entorno

| ID | Componente | Procedimiento | Resultado esperado |
|---|---|---|---|
| V-01 | Copilot Studio | Crear un agente con **Otra forma de crear > Build with standard orchestration** | Agente creado con temas clásicos |
| V-02 | Agent flow + SharePoint | Crear un agent flow con *Cuando se crea un elemento* en una lista de prueba | El flujo se ejecuta al crear un elemento |
| V-03 | Jira | Ejecutar *Crear una incidencia nueva (V2)* en el proyecto `SOP` | Devuelve una clave `SOP-###` |
| V-04 | Confluence | Listar las páginas del espacio `NEXAOPS` | Devuelve PRC-01, PRC-02 y PRC-03 |
| V-05 | AI Builder | Reconocer texto de `OS-2026-0419_escaneado.pdf` | Devuelve las líneas con Folio, Cliente y Monto |
| V-06 | Interfaz HTML | Abrir `http://localhost:8080/` con `config.js` completado e iniciar sesión | El tablero muestra los registros de una lista de prueba |

**Criterio de entorno listo:** V-01 a V-06 aprobadas con una cuenta de participante.

# Comandos de Verificación

**Plataforma y terminal:** Windows, PowerShell.

```powershell
python --version
python -m http.server 8080
```

**Resultado esperado:** versión de Python 3.10 o superior y el mensaje `Serving HTTP on :: port 8080`.

# Troubleshooting

| Síntoma | Causa probable | Corrección |
|---|---|---|
| No aparece *Build with standard orchestration* | Interfaz o política del entorno | Revisar la versión de Copilot Studio del inquilino y la configuración del entorno |
| Error de licencia al usar Jira o Confluence | Conector premium sin licencia | Asignar la licencia que permita conectores premium |
| AI Builder sin créditos | Capacidad no asignada al entorno | Asignar capacidad en el centro de administración de Power Platform |
| `AADSTS50011` en la interfaz HTML | URI de redirección no registrado | Registrar `http://localhost:8080/` como SPA |
| `AADSTS65001` | Falta consentimiento | Otorgar consentimiento de administrador a `Sites.Read.All` |

# Checklist Final

- [ ] Entorno `Nexa-Curso` con Dataverse, AI Builder y participantes con rol Environment Maker.
- [ ] *Build with standard orchestration* disponible para los participantes.
- [ ] Sitio `NexaOperaciones` con participantes como miembros.
- [ ] Proyecto Jira `SOP` y espacio Confluence `NEXAOPS` con las tres páginas.
- [ ] Conexiones de Jira y Confluence disponibles en el entorno.
- [ ] Registro de aplicación SPA con `Sites.Read.All` consentido; Id. de cliente e inquilino entregados.
- [ ] Python 3 o Visual Studio Code con Live Server en los equipos.
- [ ] Validaciones V-01 a V-06 completadas.

# Resumen

Cada participante trabaja en el entorno `Nexa-Curso` con su propia lista, biblioteca y agente sobre el sitio compartido `NexaOperaciones`, usa las conexiones de Jira y Confluence del curso y ejecuta la interfaz HTML en `http://localhost:8080/` con inicio de sesión delegado.

## Registro de validación

| Fecha | Responsable | Entorno probado | Resultado | Limitaciones o acciones pendientes |
|---|---|---|---|---|
| [AAAA-MM-DD] | [NOMBRE] | [INQUILINO / ENTORNO] | [APTO / NO APTO] | [DETALLE O NINGUNA] |

## Referencias oficiales

| Documento | URL |
|---|---|
| Microsoft Copilot Studio | https://learn.microsoft.com/es-es/microsoft-copilot-studio/ |
| Agent flows | https://learn.microsoft.com/es-es/microsoft-copilot-studio/flows-overview |
| AI Builder: reconocimiento de texto | https://learn.microsoft.com/es-es/ai-builder/prebuilt-text-recognizer |
| Conector de Jira | https://learn.microsoft.com/es-es/connectors/jira/ |
| Conector de Confluence | https://learn.microsoft.com/es-es/connectors/confluence/ |
| Registro de aplicaciones SPA | https://learn.microsoft.com/es-es/entra/identity-platform/scenario-spa-app-registration |
| Microsoft Graph: elementos de lista | https://learn.microsoft.com/es-es/graph/api/listitem-list |
