// Configuración de la interfaz HTML del caso Nexa Servicios Industriales.
// Sustituya los valores entre corchetes con los datos entregados por el instructor.
// Este archivo NO contiene secretos: la aplicación usa inicio de sesión delegado (MSAL)
// y solo puede leer lo que la cuenta del participante tenga permitido en SharePoint.
window.NEXA_CONFIG = {
  // Id. de la aplicación (cliente) registrada por el administrador en Microsoft Entra ID
  clientId: "[CLIENT_ID]",
  // Id. del inquilino (tenant) de Microsoft 365 del curso
  tenantId: "[TENANT_ID]",
  // Nombre de host del inquilino de SharePoint, por ejemplo: contoso.sharepoint.com
  sharePointHost: "[TENANT].sharepoint.com",
  // Ruta del sitio del curso, por ejemplo: /sites/NexaOperaciones
  sitePath: "/sites/NexaOperaciones",
  // Nombre de la lista compartida creada en la Práctica 1
  listName: "Solicitudes_[INICIALES]",
  // Dirección desde la que se sirve la página (debe coincidir con el URI de redirección registrado)
  redirectUri: "http://localhost:8080/"
};
