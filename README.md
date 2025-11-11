# Chat JJJ 2.0

Sistema de chat con servidor Java TCP, proxy HTTP en Node.js y cliente web.
## Integrantes

Jhoan Manuel Tovar Rendón - A0408185

Juan Pablo Martínez Rosero - A00407215

Juan Felipe Sinisterra - A00159604



## Descripción

Este proyecto es un sistema de mensajería que permite:
- Registrar usuarios e iniciar sesión
- Enviar mensajes entre usuarios
- Crear grupos de chat
- Ver historial de mensajes
- Comunicación mediante protocolo TCP

## Arquitectura

El sistema tiene 3 partes principales:

```
Cliente Web (puerto 8080) 
↓ HTTP
Proxy HTTP (puerto 3001)
↓ TCP
Servidor Java (puerto 5000)
```

### Componentes

1. **Servidor Java TCP** (`server/`)
   - Maneja la lógica del negocio
   - Guarda los datos (puede usar PostgreSQL o en memoria)
   - Protocolo TCP personalizado
   - Gestiona usuarios, mensajes y grupos

2. **Proxy HTTP** (`proxy/`)
   - Convierte peticiones HTTP a TCP
   - API REST para el cliente web
   - Maneja CORS

3. **Cliente Web** (`client/`)
   - Interfaz HTML/CSS/JavaScript
   - Se comunica con el proxy usando Axios
   - Webpack para desarrollo

## Requisitos

- Java JDK 11 o superior
- Node.js 14 o superior
- Gradle (opcional, viene con wrapper)
- PostgreSQL (opcional, solo si quieres usar BD)

## Instalación

1. Instalar dependencias del proxy:
```bash
cd proxy
npm install
```

2. Instalar dependencias del cliente:
```bash
cd client
npm install
```

## Ejecución

Para ver las instrucciones completas, revisa [INSTRUCCIONES_EJECUCION.md](./INSTRUCCIONES_EJECUCION.md)

Resumen rápido:

1. Iniciar servidor Java:
```bash
cd server
./gradlew run #Linux/Mac
gradlew.bat run #Windows
```

2. Iniciar proxy:
```bash
cd proxy
npm start
```

3. Iniciar cliente:
```bash
cd client
npm start
```

El navegador se abre en `http://localhost:8080`

## Estructura del Proyecto

```
chat-JJJ-2.0/
├── server/ # Servidor Java TCP
│   ├── src/main/java/ # Código Java
│   ├── build.gradle
│   └── gradlew
│
├── proxy/ # Proxy HTTP Node.js
│   ├── server.js
│   └── package.json
│
├── client/ # Cliente web
│   ├── index.html
│   ├── js/
│   ├── styles/
│   └── package.json
│
├── INSTRUCCIONES_EJECUCION.md
└── README.md
```

## Puertos

- Puerto 5000: Servidor Java TCP
- Puerto 3001: Proxy HTTP
- Puerto 8080: Cliente Web

## Funcionalidades

### Implementadas

- Registro e inicio de sesión
- Mensajes entre usuarios
- Crear grupos
- Enviar mensajes a grupos
- Ver historial de mensajes
- Listar usuarios

### No implementadas

- Notas de voz (falta tiempo real)
- Llamadas (falta tiempo real)

## Tecnologías

**Backend:**
- Java 11+
- Gradle
- PostgreSQL (opcional)
- Gson para JSON
- HikariCP para conexiones

**Proxy:**
- Node.js
- Express
- CORS

**Frontend:**
- HTML/CSS/JavaScript
- Axios
- Webpack

## Notas importantes

- El servidor Java debe iniciarse ANTES que el proxy
- El proxy debe iniciarse ANTES que el cliente
- Asegúrate de que los puertos estén libres
- Si usas PostgreSQL, configúralo en lugar del repositorio en memoria

## Solución de problemas

Si tienes problemas, revisa la sección de solución de problemas en [INSTRUCCIONES_EJECUCION.md](./INSTRUCCIONES_EJECUCION.md)

---

Compunet I - 2025-II
