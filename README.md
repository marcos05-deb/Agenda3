# Sistema de Agenda Universitaria

## Instalación y Ejecución

### Requisitos previos
- Node.js (versión 14 o superior)
- Navegador web moderno

### Pasos para lanzar el sitio

1. **Abrir terminal en la carpeta del proyecto**
      cd Agenda3
   
2. **Instalar dependencias del backend**
      npm install
   
3. **Inicializar la base de datos**
      node initDB.js
   
4. **Iniciar el servidor backend**
      node server.js
      El servidor se ejecutará en: `http://localhost:3000`

5. **Abrir el frontend**
   - Abre el archivo `public/index.html` en tu navegador
   - O usa un servidor local para el frontend:
          # Si tienes Python
     python -m http.server 8000
     # Luego abre: http://localhost:8000/public
     
### Acceso rápido (con servidor backend ejecutándose)

1. **Método 1: Servidor estático simple**
      # En una terminal, ejecuta:
   cd Agenda3
   node server.js
   
   # En otra terminal:
   cd Agenda3/public
   npx serve
   # Abre: http://localhost:3000 (backend) y http://localhost:5000 (frontend)
   
2. **Método 2: Usando Live Server (VS Code)**
   - Instala la extensión "Live Server" en VS Code
   - Haz clic derecho en `public/index.html` → "Open with Live Server"
   - Asegúrate de que `node server.js` esté ejecutándose en otra terminal

### Usuarios de prueba
Puedes registrar un nuevo usuario desde la interfaz o usar:
- Email: `estudiante@universidad.edu`
- Contraseña: `password123`

### Notas importantes
- El backend debe estar ejecutándose para que el login y las anotaciones funcionen
- La base de datos SQLite se crea automáticamente en `agenda.db`
- Para desarrollo, puedes usar `npm run dev` si configuras nodemon

### Solución de problemas
- **Error "Cannot find module"**: Ejecuta `npm install` nuevamente
- **Error de puerto en uso**: Cambia el puerto en `server.js` línea 15
- **CORS errors**: Asegúrate de que el frontend se sirve desde el mismo origen o configura proxy

### Estructura del proyecto
Agenda3/
├── public/           # Frontend (HTML, CSS, JS)
├── server.js        # Servidor backend
├── initDB.js        # Inicialización de BD
├── agenda.db        # Base de datos SQLite
└── package.json     # Dependencias

¡Listo! Tu sistema de agenda universitaria está funcionando.