# Instrucciones de Ejecución - Tarea 2

Este documento explica cómo ejecutar los 3 componentes del proyecto: el servidor Java TCP, el proxy HTTP y el cliente web.

## Prerrequisitos

1. **Java JDK 11 o superior**
   - Verificar: `java -version`
   - Descargar desde: https://adoptium.net/

2. **Node.js 14 o superior**
   - Verificar: `node -v`
   - Descargar desde: https://nodejs.org/

3. **Gradle** (opcional, el wrapper está incluido)
   - El proyecto incluye Gradle Wrapper (`gradlew`)

## Paso 1: Iniciar el Servidor Java TCP (Puerto 5000)

El servidor Java maneja toda la lógica de negocio y persistencia de datos.

### Opción A: Usando Gradle Wrapper (Recomendado)

\`\`\`bash
# En Windows
cd server
gradlew.bat run

# En Linux/Mac
cd server
./gradlew run
\`\`\`

### Opción B: Usando Gradle instalado

\`\`\`bash
cd server
gradle run
\`\`\`

**Salida esperada:**
\`\`\`
Servidor TCP iniciado en el puerto 5000
Esperando conexiones...
\`\`\`

**Nota:** Deja esta terminal abierta. El servidor debe permanecer ejecutándose.

---

## Paso 2: Iniciar el Proxy HTTP (Puerto 3001)

El proxy traduce peticiones HTTP del cliente web a mensajes TCP para el servidor Java.

Abre una **nueva terminal**:

\`\`\`bash
cd proxy
npm install
npm start
\`\`\`

**Salida esperada:**
\`\`\`
Proxy HTTP iniciado en puerto 3001
Conectando al servidor TCP en localhost:5000...
\`\`\`

**Nota:** El proxy necesita que el servidor Java esté ejecutándose. Si ves errores de conexión, verifica que el servidor Java esté activo.

---

## Paso 3: Abrir el Cliente Web

El cliente web es una aplicación HTML/CSS/JavaScript puro que se comunica con el proxy.

### Opción A: Servidor HTTP con Python (Recomendado)

\`\`\`bash
cd client
python -m http.server 8080
\`\`\`

Luego abre en tu navegador: **http://localhost:8080**

### Opción B: Servidor HTTP con Node.js

\`\`\`bash
cd client
npx http-server -p 8080
\`\`\`

Luego abre en tu navegador: **http://localhost:8080**

### Opción C: Abrir directamente el archivo

Simplemente abre el archivo `client/index.html` con doble clic o desde tu navegador.

**Nota:** Algunos navegadores pueden tener restricciones CORS al abrir archivos locales. Es mejor usar un servidor HTTP.

---

## Resumen de Puertos

- **Puerto 5000**: Servidor Java TCP (backend)
- **Puerto 3001**: Proxy HTTP (intermediario)
- **Puerto 8080**: Cliente Web (opcional, solo si usas servidor HTTP)

---

## Orden de Ejecución Importante

1. **Primero:** Servidor Java (puerto 5000)
2. **Segundo:** Proxy HTTP (puerto 3001) - necesita el servidor Java activo
3. **Tercero:** Cliente Web en el navegador

---

## Uso del Cliente Web

1. **Registrar usuario:**
   - Introduce un nombre de usuario
   - Haz clic en "Registrar"

2. **Iniciar sesión:**
   - Introduce tu nombre de usuario
   - Haz clic en "Iniciar Sesión"

3. **Crear grupo:**
   - Haz clic en "Crear Grupo"
   - Introduce el nombre del grupo
   - Añade miembros separados por comas

4. **Enviar mensaje:**
   - Selecciona un usuario o grupo de la lista
   - Escribe tu mensaje
   - Presiona Enter o haz clic en "Enviar"

5. **Ver historial:**
   - Selecciona un usuario o grupo
   - El historial se carga automáticamente

---

## Solución de Problemas

### El servidor Java no inicia

\`\`\`bash
# Verificar versión de Java
java -version

# Debe ser Java 11 o superior
# Si no está instalado, descargar desde https://adoptium.net/
\`\`\`

### El proxy no conecta con el servidor

1. Verifica que el servidor Java esté ejecutándose
2. Verifica que el puerto 5000 no esté en uso por otra aplicación
3. Revisa los logs del servidor para ver errores

### El cliente web no se comunica con el proxy

1. Verifica que el proxy esté ejecutándose en el puerto 3001
2. Abre la consola del navegador (F12) para ver errores
3. Verifica que no haya bloqueadores de popup o extensiones que interfieran

### Error: "Cannot find module"

\`\`\`bash
cd proxy
rm -rf node_modules
npm install
\`\`\`

---

## Estructura del Proyecto

\`\`\`
chatJJJ10/
├── server/              # Servidor Java TCP (Tarea 1)
│   ├── src/
│   ├── build.gradle     # Configuración de Gradle
│   └── gradlew          # Gradle Wrapper
│
├── proxy/               # Proxy HTTP con Express (Tarea 2)
│   ├── server.js
│   └── package.json
│
└── client/              # Cliente web HTML/CSS/JS (Tarea 2)
    ├── index.html
    ├── styles/
    └── js/
\`\`\`

---

## Funcionalidades Implementadas (Tarea 2)

- Registro e inicio de sesión de usuarios
- Crear grupos de chat
- Enviar mensajes a usuarios individuales
- Enviar mensajes a grupos
- Visualizar historial de mensajes

**Funcionalidades NO implementadas (según los requerimientos):**
- Notas de voz (requiere comunicación en tiempo real)
- Llamadas (requiere comunicación en tiempo real)

---

## Contacto y Soporte

Si tienes problemas ejecutando el proyecto, verifica:
1. Todos los prerrequisitos están instalados
2. Los puertos 5000 y 3001 están disponibles
3. Los logs de cada componente para identificar errores específicos
