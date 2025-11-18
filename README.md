# Taxi Fedeamigo - Sistema de Eliminación de Cuentas

## 🔒 Configuración de Seguridad

### Variables de Entorno

Para mayor seguridad, las credenciales de Firebase están configuradas en variables de entorno. Sigue estos pasos:

#### 1. Crear archivo `.env`

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```bash
# Configuración de Firebase
FIREBASE_API_KEY=AIzaSyCUTZiBz1KwdzY6NL6IE9wtm2OKVRx227U
FIREBASE_AUTH_DOMAIN=servicetes-6b474.firebaseapp.com
FIREBASE_PROJECT_ID=servicetes-6b474
FIREBASE_STORAGE_BUCKET=servicetes-6b474.firebasestorage.app
FIREBASE_MESSAGING_SENDER_ID=49955890592
FIREBASE_APP_ID=1:49955890592:web:f432ac165ced97613770c5
FIREBASE_MEASUREMENT_ID=G-L4C46X7GJH

# Configuración de la empresa
COMPANY_NAME=Taxi Fedeamigo
COMPANY_PHONE=0983511511
COMPANY_EMAIL=info@taxifedeamigo.com
COMPANY_ADDRESS=Quito, Ecuador
```

#### 2. Configurar servidor web

Para usar variables de entorno en el navegador, necesitas un servidor que procese el archivo `.env`. Puedes usar:

- **Node.js con dotenv**: Para desarrollo local
- **Servidor web con procesamiento de variables**: Para producción
- **Build tools**: Como Webpack, Vite, etc.

#### 3. Ejemplo con Node.js

```bash
npm install dotenv
```

```javascript
require('dotenv').config();
// Ahora process.env.FIREBASE_API_KEY estará disponible
```

### 🚨 Importante

- **NUNCA** subas el archivo `.env` al control de versiones
- **SÍ** sube el archivo `.env.example` como plantilla
- Mantén las credenciales seguras y no las compartas
- Usa diferentes credenciales para desarrollo y producción

### 📁 Estructura de Archivos

```
service-politicas/
├── .env                    # Variables de entorno (NO subir a git)
├── .env.example           # Plantilla de variables (SÍ subir a git)
├── config.js              # Configuración de Firebase
├── eliminar-cuenta.html   # Página principal
├── index.html             # Página de inicio
└── README.md              # Este archivo
```

### 🔧 Configuración del Servidor

Si estás usando XAMPP, asegúrate de que tu servidor web pueda procesar archivos `.env` o considera usar un servidor Node.js para desarrollo.

### 📞 Soporte

Para ayuda técnica, contacta a:
- **Email**: info@taxifedeamigo.com
- **Teléfono**: 0983511511
- **Dirección**: Quito, Ecuador
