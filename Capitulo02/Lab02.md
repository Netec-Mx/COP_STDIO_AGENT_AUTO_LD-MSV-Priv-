# Práctica 2. Automatización inteligente con OCR

**Módulo 2. Implementación de flujos inteligentes con OCR para el procesamiento automatizado de documentos**

**Escenario:** Fondo Horizonte es una entidad ficticia administradora de fondos de pensiones y cesantías en Colombia que opera con múltiples aliados tecnológicos, firmas auditoras, proveedores de servicios BPO (Business Process Outsourcing) y áreas internas de Operaciones, Tecnología, Riesgo y PMO.

En la situación actual del laboratorio, la gestión documental y operativa de sus procesos internos y de proveedores está fragmentada en distintas plataformas:

- Los contratos de servicios, anexos de seguridad de la información, facturas de proveedores, soportes de afiliación/novedades y actas de entrega se reciben como archivos PDF o imágenes escaneadas —en ocasiones con baja resolución, sellos superpuestos o escaneos inclinados— en bibliotecas de SharePoint.

- Los requerimientos tecnológicos, hallazgos de auditoría, incidencias operativas y bloqueos se gestionan en Jira, mientras que las políticas de cumplimiento normativo, manuales operativos, acuerdos de nivel de servicio (ANS) y guías técnicas se documentan en Confluence.

- Los analistas de operaciones, gestores de proveedores, oficiales de cumplimiento y coordinadores de PMO deben revisar documentos manualmente y consultar varias herramientas por separado para validar requisitos regulatorios, detectar soportes incompletos, hacer seguimiento a tickets bloqueados o identificar riesgos en los tiempos de atención.

En este laboratorio implementarás un flujo de automatización inteligente con reconocimiento óptico de caracteres (OCR) para Fondo Horizonte, permitiendo que el agente procese documentos no estructurados —como facturas escaneadas, actas de entrega firmadas y soportes en PDF o imagen.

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

### Tarea 1. Creación del flujo OCR

Paso 1. Ingresa al sitio de Sharepoint del laboratorio pasado, y luego dirígete a **Control Documental** y a la carpeta `01_Documentos_Entrantes`.

Paso 2. Carga el archivo `Factura Electrónica FAC-8921 - Servicios Cloud & Soporte Andina S.A.S.pdf` que se encuentra en este repositorio. 

Paso 3. Dentro de Copilot Studio (`copilotstudio.microsoft.com`) agrega una nueva herramienta.

Paso 4. Selecciona **+ Add** en Añadir una herramienta y selecciona Workflow.

Paso 5. En el nodo **When an agent calls the flow**, haz clic en **+ Add an input** y crea los campos que el agente le pasará al flujo:

- FileName (Texto): nombre del archivo: `Factura Electrónica FAC-8921 - Servicios Cloud & Soporte Andina S.A.S..pdf`.
- FolderPath (Texto): ruta de origen: `01_Documentos_Entrantes`.

Paso 6. Entre el nodo **When an agent calls the flow** y **Respond to the agent** haz clic en **+**. 

Paso 7. Elige **Connector** > **SharePoint**. Selecciona la acción **Get file content** y configura sus campos:

- Site Address: selecciona el sitio de SharePoint de Fondo Horizonte.

- File Path: selecciona el archivo de la factura de Sharepoint.

Paso 8. Haz clic en **+** inmediatamente después de **Get file content** y selecciona el bloque **Extract** en el panel Add.

Paso 9. En **Document** selecciona **File Content**.

Paso 10. En Output selecciona **Suggest fields from sample document** y sube el PDF.

Paso 11. Haz clic en **+** después de **Extract**, selecciona **Variable** e inicializa una variable numérica llamada `DiferenciaMonto` de tipo **Float**.

Paso 12. En el campo **Value** crearás una expression usando un asistente de IA, entonces ingresa en el ícono del rayo ⚡ selecciona la segunda pestaña y agrega el siguiente prompt: 

```text
Obtener el valor del subtotal de Extract limpiando puntos, comas y espacios del campo.
```

Y haz clic en el botón **Generate**

Paso 13. Observa el resultado y haz clic en **Insert**. Debe ser similar a este: 

```text
Genera una expresión de flujo que tome el valor de subtotal de Extract que limpie puntos, comas y espacios, lo convierta a número flotante y le reste la variable o entrada dinámica MontoContrato (también limpiada y convertida a número flotante).
```

![LabImage](../images/Screenshot_10.png)

Paso 14. Haz clic en el botón **+** al lado del nodo **Variable** y agrega una condición **If/Else** para evaluar el resultado calculado en DiferenciaMonto.

Paso 15. Configura la condición a `DiferenciaMonto Is greater than 0`

Paso 16. Pulsa **+** en la rama If y elige **Human review**.

Paso 17. Selecciona **Not connected** en el campo **Connection** y crea una nueva conexión sin nombre. 

Paso 18. En título agrega: `Sobrecosto en [Invoice_number]`.

> ⚠️ Reemplaza [Invoice_number] por el valor dinámico.

Paso 19. En el mensaje agrega:

```text
Se detectó una discrepancia de monto en la factura [Invoice_number] del proveedor [Issuer_name]. Subtotal facturado: [Subtotal]. Diferencia frente al contrato CT-2026-014: [DiferenciaMonto]. ¿Apruebas el bloqueo en Observados y el escalamiento en Jira según las políticas de ANS?`
```

> ⚠️ Reemplaza [Invoice_number], [Issuer_name], [Subtotal] y [DiferenciaMonto] por los valores dinámicos.

Paso 20. En **Assigned to** agrega tu usuario. 

Paso 21. En **Channel** selecciona `Teams`.

Paso 22. En **+ Add an input** selecciona un campo booleano, renómbralo por `AprobacionEscalamiento`.

Paso 23. Agrega un nuevo condicional **If/Else** frente a **Human review**.

Paso 24. Configura la condición a AprobacionEscalamiento Equals True.

Paso 25. Crea un nuevo nodo en If al conector de Sharepoint **Move file**.

Paso 26. Configura el nodo **Sharepoint - Move file** de la siguiente manera:

* **Current site address:** Sitio de Sharepoint del laboratorio
* **File to move:** La factura pdf que está en /01_Documentos_Entrantes
* **Destination site address:** Sitio de Sharepoint del laboratorio
* **Destination folder:** /03_Observados_Revision_Manual
* **If another file is already there:** selecciona `Replace`.

Paso 27. Junto a **Move file**, haz clic en + y selecciona Jira y elige **Add comment**.

Paso 28. Configura el nodo de la siguiente manera:

* **Issue Key:** `KAN-2`

* **Comment:** Hubo un sobrecosto por [DiferenciaMonto].

Paso 29. Finalmente, junto al nodo **Add comment** configura el nodo **Respond to the agent** de la siguiente manera:

* Haz clic en **+ Add an output**.

* Agrega un campo **CarpetaDestino**(texto): La carpeta final en SharePoint.

Paso 30. Haz clic en los tres puntos del costado superior derecho **...** y selecciona **Settings**. Luego habilita la opción: **Asynchronous response**

> 📝 El agente que invoca el workflow deja de esperar una respuesta síncrona tras 2 minutos, pero el nodo Human review (una aprobación humana) puede tardar más de 2 minutos en ser respondido. Por lo cual configuramos más opción de respuestas asíncronas. 

Paso 31. Ahora ve a la rama Else de tu primera condición para completar cuando no hay sobrecosto. Agrega **SharePoint - Move file**, y configúralo de la siguiente manera:

* **Current site address:** Sitio de Sharepoint del laboratorio
* **File to move:** La factura pdf que está en /01_Documentos_Entrantes
* **Destination site address:** Sitio de Sharepoint del laboratorio
* **Destination folder:** /02_Aprobados_y_Contratos
* **If another file is already there:** selecciona `Replace`. 

Paso 32. Frente al nodo **Move file 2** agrega una nueva acción **Respond to agent 2**.

Paso 33. Haz clic en **+ Add an output** y configura:

* **CarpetaDestino**(texto): La carpeta final en SharePoint.
* Haz clic en los tres puntos del costado superior derecho **...** y selecciona **Settings**. Luego habilita la opción: **Asynchronous response**

Paso 34. Si no se aprueba por parte de la revisión humana sólo terminaría con una respuesta al agente, por lo cual, en la segunda condición agrega un nodo **Respond to Agent** junto a **Else** con el siguiente campo de texto:

* **CarpetaDestino**(texto): La carpeta final en SharePoint.

Paso 35. En este caso también haz clic en los tres puntos del costado superior derecho **...** y selecciona **Settings**. Luego habilita la opción: **Asynchronous response**

> **Cómo queda la regla completa:**
> 
> **Condición (If):** DiferenciaMonto Is greater than 0
>
> * **Qué significa:** Si el subtotal de la factura supera el valor contractual (DiferenciaMonto será 5700000 con FAC-8921_ServiciosCloud.pdf), entra por la rama If (discrepancia detectada: Human review -> mover a 03_Observados_Revision_Manual -> registrar en Jira).
> 
> **Rama alternativa (Else):** Se crea automáticamente para cuando no se cumple la condición (DiferenciaMonto <= 0).
> 
> * **Qué significa:** Si no hay sobrecosto, entra por Else y simplemente mueve el archivo en SharePoint a 02_Aprobados_y_Contratos.

Tu flujo debería tener un aspecto similar a este:

![LabImage](../images/Screenshot_11.png)

Paso 36. Cambia el nombre al flujo por `Validador OCR`. Guárdalo y publícalo. 

### Tarea 2. Integración del flujo OCR con el agente

Paso 1. Regresa a la página del agente y agrega la herramienta flujo de trabajo con el nombre **Validator OCR**.

Paso 2. Cambia a la pestaña **Probar**.

Paso 3. Envía el siguiente prompt:

```text
Procesa la factura FAC-8921_ServiciosCloud.pdf que está en la carpeta 01_Documentos_Entrantes usando Validador OCR, valida si hay diferencia de monto frente al contrato CT-2026-014 y ejecuta el flujo correspondiente.
```

Paso 4. Debería ejecutarse el flujo a través de la herramienta **Validador OCR**.

![LabImage](../images/Screenshot_12.png)

Paso 5. Abre tu aplicación de Microsoft Teams en el navegador o escritorio. En algunos instantes debería llegar un chat solicitando la aprobación.

![LabImage](../images/Screenshot_13.png)

Paso 5. Verifica la respuesta en Teams.

Paso 6. Ingresa a Jira y verifica que el ticket **KAN-2** haya sido modificado con la discrepancia.

¡Felicitaciones! 🎉🎊🥳 Terminaste el laboratorio.
