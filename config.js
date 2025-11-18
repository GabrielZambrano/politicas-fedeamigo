// Configuración de Firebase - Variables de entorno
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const FIREBASE_CONFIG = {
  apiKey: process.env.FIREBASE_API_KEY || "AIzaSyD3ql9v4Uj5EaJ5xH2Ekb4aaUuu0eW9fj4",
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || "ecudriver-d72d3.firebaseapp.com",
  databaseURL: process.env.FIREBASE_DATABASE_URL || "https://ecudriver-d72d3.firebaseio.com",
  projectId: process.env.FIREBASE_PROJECT_ID || "ecudriver-d72d3",
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "ecudriver-d72d3.appspot.com",
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "60716741280",
  appId: process.env.FIREBASE_APP_ID || "1:60716741280:web:1760cafa722f92f6e84fc5",
  measurementId: process.env.FIREBASE_MEASUREMENT_ID || "G-BLFDN35CME"
};

// Configuración de la empresa
const COMPANY_CONFIG = {
  name: process.env.COMPANY_NAME || "Taxi Fedeamigo",
  phone: process.env.COMPANY_PHONE || "0983511511",
  email: process.env.COMPANY_EMAIL || "info@taxifedeamigo.com",
  address: process.env.COMPANY_ADDRESS || "Quito, Ecuador"
};

// Exportar configuración
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FIREBASE_CONFIG, COMPANY_CONFIG };
}
