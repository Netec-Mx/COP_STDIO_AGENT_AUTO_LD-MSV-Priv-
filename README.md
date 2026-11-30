<a href="https://netec.com">
  <img src="https://static.wixstatic.com/media/96edd2_934dddb3230b4b16b1d1c56c51143738~mv2.png" alt="Logo de Netec" width="300"/>
</a>

# Desarrollo de Agentes Autónomos con Microsoft Copilot Studio

## Plataforma de laboratorios

Te damos la bienvenida a la **plataforma de laboratorios** del curso **Desarrollo de Agentes Autónomos con Microsoft Copilot Studio**. Aquí podrás explorar diferentes tecnologías a través de prácticas guiadas. ¡Desarrolla tus habilidades y lleva tus conocimientos al siguiente nivel!

Las tres prácticas construyen un mismo caso empresarial para la empresa ficticia **Nexa Servicios Industriales**: un agente de Copilot Studio integrado con SharePoint, Jira y Confluence; un flujo de agente con reconocimiento de texto (OCR) para órdenes de servicio; y una interfaz HTML que visualiza los resultados. Cada práctica parte del resultado de la anterior, por lo que deben realizarse en orden. Antes de comenzar, revisa la [Guía de configuración del entorno](SETUP_GUIDE.md).

```mermaid
flowchart LR
    P1["Práctica 1<br/>Agente autónomo<br/>SharePoint · Jira · Confluence"] --> P2["Práctica 2<br/>Flujo de agente con OCR"]
    P2 --> P3["Práctica 3<br/>Interfaz HTML"]
    L[("Lista compartida<br/>de SharePoint")]
    P1 --- L
    P2 --- L
    P3 --- L
    style L fill:#e6f4ea,stroke:#1e7b34
```

## Lista de laboratorios

Cada uno de estos laboratorios está diseñado para ofrecerte una experiencia práctica. Haz clic en los enlaces para comenzar.

### [Práctica 1. Creación de un agente autónomo con integraciones empresariales](Capitulo01/README.md)

  - **Descripción**: Configurar un agente con orquestación estándar que consulta la lista de SharePoint, busca procedimientos en Confluence y crea incidencias en Jira mediante agent flows, y validar la activación automática del proceso para solicitudes de prioridad Alta.

  - ⏱️ **Duración estimada**: 90 min.

### [Práctica 2. Automatización inteligente con OCR](Capitulo02/README.md)

  - **Descripción**: Implementar un agent flow que reconoce el texto de órdenes de servicio en PDF o imagen con AI Builder, extrae sus datos, los guarda en la lista compartida y comprobar que el agente los consulta.

  - ⏱️ **Duración estimada**: 90 min.

### [Práctica 3. Integración con una interfaz visual HTML](Capitulo03/README.md)

  - **Descripción**: Conectar una interfaz HTML preconfigurada a la lista compartida mediante acceso seguro delegado y visualizar dinámicamente las solicitudes escaladas y los resultados del OCR.

  - ⏱️ **Duración estimada**: 60 min.

---

## 📬 **Contacto y más información**

Si tienes alguna pregunta o necesitas más detalles, no dudes en [contactarnos](mailto:soporte@netec.com). También puedes encontrar más recursos en nuestra [página](https://netec.com).

---

¡Gracias por visitar nuestra plataforma! No olvides revisar todos los laboratorios y comenzar tu viaje de aprendizaje hoy mismo.
