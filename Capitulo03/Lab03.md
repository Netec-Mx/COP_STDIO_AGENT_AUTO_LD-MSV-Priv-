# Práctica 3. Visualización dinámica de datos de Sharepoint a través de interfaces HTML

**Módulo 1. Integración de flujos con interfaces HTML y visualización dinámica de datos de SharePoint**

**Escenario:** Fondo Horizonte es una entidad ficticia administradora de fondos de pensiones y cesantías en Colombia que opera con múltiples aliados tecnológicos, firmas auditoras, proveedores de servicios BPO (Business Process Outsourcing) y áreas internas de Operaciones, Tecnología, Riesgo y PMO.

En la situación actual del laboratorio, la gestión documental y operativa de sus procesos internos y de proveedores está fragmentada en distintas plataformas:

- Los contratos de servicios, anexos de seguridad de la información, facturas de proveedores, soportes de afiliación/novedades y actas de entrega se reciben como archivos PDF o imágenes escaneadas —en ocasiones con baja resolución, sellos superpuestos o escaneos inclinados— en bibliotecas de SharePoint.

- Los requerimientos tecnológicos, hallazgos de auditoría, incidencias operativas y bloqueos se gestionan en Jira, mientras que las políticas de cumplimiento normativo, manuales operativos, acuerdos de nivel de servicio (ANS) y guías técnicas se documentan en Confluence.

- Los analistas de operaciones, gestores de proveedores, oficiales de cumplimiento y coordinadores de PMO deben revisar documentos manualmente y consultar varias herramientas por separado para validar requisitos regulatorios, detectar soportes incompletos, hacer seguimiento a tickets bloqueados o identificar riesgos en los tiempos de atención.

En este tercer laboratorio te conectarás mediante un mecanismo de acceso seguro a una interfaz visual HTML con la lista compartida de SharePoint (`Seguimiento_Entregables`) para consultar, visualizar dinámicamente y contrastar los datos y resultados documentales de las prácticas anteriores sin desarrollar una aplicación independiente.

## Duración aproximada:

- 60 minutos.

## Tabla de ayuda:

Utiliza esta información durante el laboratorio.

| Elemento | Valor |
|---|---|
| Copilot Studio | [https://copilotstudio.microsoft.com](https://copilotstudio.microsoft.com) |
| Power Automate | [https://make.powerautomate.com](https://make.powerautomate.com) |
| Sitio de SharePoint | `https://[TENANT].sharepoint.com/sites/FondoHorizonte` |

## Instrucciones

### Tarea 1. Acceder a los datos de Sharepoint a partir de un flujo y contrastar con el html

Paso 1. Descarga el archivo `index.html` que está en este repositorio. 

Paso 2. Abre el archivo haciendo doble clic, de ser necesario, selecciona tu navegador como aplicación para abrirlo.

Paso 3. Ingresa de nuevo a tu agente en Copilot Studio.

Paso 4. Agrega una nueva herramienta de tipo flujo.

Paso 5. El primer nodo (desencadenador) puede quedar por defecto.

Paso 6. Agrega un segundo nodo de Sharepoint - Get Items (Obtener elementos).

Paso 7. Selecciona el sitio de Sharepoint del laboratorio y elige la lista **Seguimiento_Entregables**.

Paso 8. Selecciona el nodo final **Respond to the agent**. Agrega una salida de tipo Text llamada `RegistrosJSON`.

Paso 9. Al costado haz clic en el ícono del rayo ⚡, y luego selecciona la segunda pestaña **Asistente de expresiones**.

Paso 10. Agrega el siguiente prompt: `Convierte en texto JSON la lista de elementos (value) devuelta por el paso anterior de SharePoint` y haz clic en el botón **Generar**.

Paso 11. Observa que se generó automáticamente la expresión, haz clic en el botón **Insertar**.

Paso 12. Modifica el nombre del flujo a `Consultar Seguimiento Entregables`, luego guárdalo y publícalo.

Paso 13. Agrega el flujo al agente como una herramienta. 

Paso 14. Cambia de vista a la pestaña **Probar** y envía este prompt:

```text
Consulta Seguimiento_Entregables y genérame la vista HTML dinámica completa con los registros reales de SharePoint.
```

Paso 15. Verifica el resultado, es un archivo en html con la información de Sharepoint. Contrástalo con el archivo abierto anteriormente.

Paso 16. ¿Cuál documento es más completo y visiblemente mejor? Al parecer es evidente. 🤭🤓

¡Felicitaciones! 🎉🎊🥳 Terminaste el laboratorio.
