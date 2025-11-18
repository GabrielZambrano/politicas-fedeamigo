// Configuración de Firebase para navegador
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// ⚠️ IMPORTANTE: Para producción, considera usar un servidor que procese variables de entorno

// Configuración de Firebase
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD3ql9v4Uj5EaJ5xH2Ekb4aaUuu0eW9fj4",
  authDomain: "ecudriver-d72d3.firebaseapp.com",
  databaseURL: "https://ecudriver-d72d3.firebaseio.com",
  projectId: "ecudriver-d72d3",
  storageBucket: "ecudriver-d72d3.appspot.com",
  messagingSenderId: "60716741280",
  appId: "1:60716741280:web:1760cafa722f92f6e84fc5",
  measurementId: "G-BLFDN35CME"
};

// Configuración de la empresa
const COMPANY_CONFIG = {
  name: "Taxi Fedeamigo",
  phone: "0983511511",
  email: "info@taxifedeamigo.com",
  address: "Quito, Ecuador"
};

// Función para obtener configuración (permite override desde variables de entorno)
function getConfig() {
  // En el futuro, aquí podrías cargar desde un endpoint seguro del servidor
  return {
    firebase: FIREBASE_CONFIG,
    company: COMPANY_CONFIG
  };
}

// Función para validar configuración
function validateConfig() {
  const config = getConfig();
  
  // Validar que todas las credenciales de Firebase estén presentes
  const requiredFields = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'];
  const missingFields = requiredFields.filter(field => !config.firebase[field]);
  
  if (missingFields.length > 0) {
    console.error('❌ Configuración de Firebase incompleta. Campos faltantes:', missingFields);
    return false;
  }
  
  console.log('✅ Configuración de Firebase válida');
  return true;
}

// Validar configuración al cargar
if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', () => {
    validateConfig();
  });
}
