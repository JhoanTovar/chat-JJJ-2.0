# Instrucciones de Ejecución

Este documento explica cómo ejecutar los 3 componentes del proyecto: servidor Java TCP, proxy HTTP y cliente web.

## Prerrequisitos

Necesitas tener instalado:

1. **Java JDK 11 o superior**
   - Verificar: `java -version`
   - Descargar: https://adoptium.net/ o https://www.oracle.com/java/

2. **Node.js 14 o superior**
   - Verificar: `node -v` y `npm -v`
   - Descargar: https://nodejs.org/ (recomendado LTS)

3. **Gradle** (opcional)
   - El proyecto trae Gradle Wrapper, así que no necesitas instalarlo
   - Si quieres instalarlo: https://gradle.org/

4. **PostgreSQL** (opcional)
   - Solo si quieres usar base de datos en lugar de memoria

## Instalación

Primero instala las dependencias:

### Dependencias del proxy

```bash
cd proxy
npm install
cd ..
```

Esto instala express, cors y nodemon.

### Dependencias del cliente

```bash
cd client
npm install
cd ..
```

Esto instala axios, webpack y sus plugins.

## Ejecución

IMPORTANTE: Debes iniciar los componentes en este orden, porque cada uno depende del anterior.

### Paso 1: Servidor Java (Puerto 5000)

El servidor Java maneja toda la lógica y los datos.

**Opción A: Con Gradle Wrapper (recomendado)**

Windows:
```bash
cd server
gradlew.bat run
```

Linux/Mac:
```bash
cd server
./gradlew run
```

**Opción B: Con Gradle instalado**

```bash
cd server
gradle run
```

**Qué deberías ver:**
```
Servidor TCP iniciado en el puerto 5000
Esperando conexiones...
```

**Importante:** Deja esta terminal abierta, el servidor debe seguir corriendo.

---

### Paso 2: Proxy HTTP (Puerto 3001)

El proxy convierte las peticiones HTTP del cliente a mensajes TCP para el servidor Java.

Abre una **nueva terminal** (no cierres la del servidor):

```bash
cd proxy
npm start
```

**Qué deberías ver:**
```
Proxy HTTP iniciado en puerto 3001
Conectando al servidor TCP en localhost:5000...
Conexión establecida con el servidor TCP
```

**Si no conecta:**
- Verifica que el servidor Java esté corriendo
- Revisa que el puerto 5000 esté libre

**Importante:** Deja esta terminal abierta también.

---

### Paso 3: Cliente Web

El cliente es una página web que se comunica con el proxy.

**Opción A: Con Webpack (recomendado)**

Abre otra terminal nueva:

```bash
cd client
npm start
```

O:
```bash
npm run dev
```

Deberías ver algo como:
```
webpack compiled successfully
```

Y el navegador se abre automáticamente en `http://localhost:8080`

**Opción B: Con Python**

```bash
cd client
python -m http.server 8080
```

Luego abre manualmente: http://localhost:8080

**Opción C: Con Node.js**

```bash
cd client
npx http-server -p 8080
```

Luego abre manualmente: http://localhost:8080

**Opción D: Abrir directamente**

Abre `client/index.html` con el navegador.

**Nota:** Algunos navegadores tienen problemas con CORS al abrir archivos locales, mejor usa un servidor HTTP.

---

## Resumen de Puertos

- Puerto 5000: Servidor Java TCP
- Puerto 3001: Proxy HTTP
- Puerto 8080: Cliente Web

## Orden de Ejecución

El orden es importante:

```
1. Servidor Java (5000)  ← PRIMERO
2. Proxy HTTP (3001)     ← SEGUNDO (necesita el servidor)
3. Cliente Web (8080)    ← TERCERO (necesita el proxy)
```

## Cómo usar el cliente

Una vez que todo esté corriendo:

1. **Registrar usuario:**
   - Escribe un nombre de usuario
   - Click en "Registrar"

2. **Iniciar sesión:**
   - Escribe tu nombre de usuario
   - Click en "Iniciar Sesión"

3. **Crear grupo:**
   - Click en "Crear Grupo"
   - Escribe el nombre del grupo
   - Escribe los miembros separados por comas (ej: usuario1, usuario2)
   - Click en "Crear"

4. **Enviar mensaje:**
   - Selecciona un usuario o grupo de la lista
   - Escribe el mensaje
   - Enter o click en "Enviar"

5. **Ver historial:**
   - Selecciona un usuario o grupo
   - El historial se carga solo

## Solución de Problemas

### El servidor Java no inicia

**Problemas comunes:**
- "java: command not found" → No tienes Java instalado
- "UnsupportedClassVersionError" → Versión de Java muy antigua
- Puerto 5000 ocupado → Otra aplicación está usando el puerto

**Soluciones:**

1. Verificar Java:
```bash
java -version
```
Debe ser 11 o superior. Si no, instala desde https://adoptium.net/

2. Verificar puerto 5000:
```bash
# Windows
netstat -ano | findstr :5000

# Linux/Mac
lsof -i :5000
```
Si está ocupado, cierra la aplicación que lo usa o cambia el puerto.

3. Permisos en Linux/Mac:
```bash
chmod +x gradlew
```

### El proxy no conecta

**Problemas comunes:**
- "ECONNREFUSED" o "Connection refused"
- No puede conectar al servidor TCP

**Soluciones:**

1. Verifica que el servidor Java esté corriendo
   - Debe decir "Servidor TCP iniciado en el puerto 5000"

2. Verifica el puerto 5000:
```bash
# Windows
netstat -ano | findstr :5000

# Linux/Mac
lsof -i :5000
```

3. Revisa la configuración en `proxy/server.js`:
   - `TCP_SERVER_HOST` debe ser `'localhost'`
   - `TCP_SERVER_PORT` debe ser `5000`

4. Revisa los logs del servidor Java por errores

### El cliente no se comunica con el proxy

**Problemas comunes:**
- "Failed to fetch" en la consola
- Error de CORS
- Error 404 o 500

**Soluciones:**

1. Verifica que el proxy esté corriendo
   - Debe decir "Proxy HTTP iniciado en puerto 3001"

2. Abre la consola del navegador:
   - F12 o Ctrl+Shift+I (Windows/Linux) / Cmd+Option+I (Mac)
   - Ve a la pestaña Console para ver errores
   - Ve a Network para ver las peticiones

3. Verifica la URL en `client/js/api.js`:
   - Debe ser `http://localhost:3001`

4. Verifica CORS en `proxy/server.js`:
   - Debe tener `cors()` configurado

5. Desactiva extensiones del navegador que puedan interferir

### Error: "Cannot find module"

**Soluciones:**

1. Reinstalar dependencias del proxy:
```bash
cd proxy
rm -rf node_modules
rm package-lock.json
npm install
```

2. Reinstalar dependencias del cliente:
```bash
cd client
rm -rf node_modules
rm package-lock.json
npm install
```

3. Verificar Node.js:
```bash
node -v
```
Debe ser 14 o superior.

### Puerto ocupado

**Error:** "EADDRINUSE: address already in use"

**Soluciones:**

1. Ver qué proceso usa el puerto:
```bash
# Windows
netstat -ano | findstr :PUERTO

# Linux/Mac
lsof -i :PUERTO
```

2. Cerrar el proceso:
```bash
# Windows (reemplaza PID)
taskkill /PID PID /F

# Linux/Mac
kill -9 PID
```

3. O cambia el puerto en la configuración del componente

## Estructura del Proyecto

```
chat-JJJ-2.0/
├── server/              # Servidor Java TCP
│   ├── src/main/java/   # Código Java
│   ├── build.gradle
│   └── gradlew
│
├── proxy/               # Proxy HTTP
│   ├── server.js
│   └── package.json
│
├── client/              # Cliente web
│   ├── index.html
│   ├── js/
│   ├── styles/
│   └── package.json
│
├── INSTRUCCIONES_EJECUCION.md
└── README.md
```

## Funcionalidades

### Implementadas

- Registro de usuarios
- Inicio de sesión
- Mensajes entre usuarios
- Crear grupos
- Mensajes a grupos
- Ver historial
- Listar usuarios
- Guardar datos

### No implementadas

- Notas de voz (necesita tiempo real)
- Llamadas (necesita tiempo real)

## Verificar que todo funciona

1. Servidor Java dice "Servidor TCP iniciado en el puerto 5000"
2. Proxy dice "Proxy HTTP iniciado" y "Conexión establecida"
3. Cliente se abre en el navegador sin errores
4. Puedes registrar un usuario
5. Puedes iniciar sesión
6. Puedes ver la lista de usuarios
7. Puedes enviar mensajes

Si algo no funciona:
1. Verifica que tengas todo instalado
2. Verifica que los puertos estén libres
3. Revisa los logs de cada componente
4. Revisa la sección de solución de problemas arriba
5. Verifica que iniciaste todo en el orden correcto

---

2025-II
