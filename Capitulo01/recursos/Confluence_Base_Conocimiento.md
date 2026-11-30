# Contenido de Confluence para el caso Nexa (preparación del administrador)

Crear en Confluence el espacio **Nexa Operaciones** (clave `NEXAOPS`) con las tres páginas siguientes. El texto es ficticio y se utiliza en la Práctica 1 para que el agente consulte procedimientos desde Confluence.

---

## PRC-01 Atención de incidencias de prioridad alta

- **Tiempo máximo de primera respuesta:** 30 minutos.
- **Tiempo objetivo de solución:** 4 horas.
- Toda incidencia de prioridad **Alta** se registra en Jira, proyecto **SOP**, tipo **Incidencia**, y se notifica al coordinador de guardia.
- El ejecutivo confirma al cliente el número de ticket y el horario estimado de atención.
- Si no hay solución en 2 horas, se escala al especialista de nivel 2.

## PRC-02 Solicitudes de servicio programadas

- Las solicitudes de prioridad **Media** se atienden en un máximo de 24 horas hábiles.
- Las solicitudes de prioridad **Baja** se atienden en un máximo de 72 horas hábiles.
- No requieren ticket en Jira salvo que el cliente lo solicite o se reclasifiquen a prioridad Alta.

## PRC-03 Órdenes de servicio en papel o imagen

- Las órdenes de servicio recibidas como PDF o imagen se cargan en la biblioteca **Documentos de entrada** del sitio de SharePoint.
- El flujo de reconocimiento de texto registra el folio, cliente, fecha, tipo de servicio, monto y prioridad en la lista de solicitudes con **Origen = OCR**.
- El coordinador verifica que el monto y el folio coincidan con el documento antes de facturar.
