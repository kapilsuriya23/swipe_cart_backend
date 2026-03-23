const admin = require('firebase-admin');
const path  = require('path');
const fs    = require('fs');

const serviceAccountPath = path.resolve(
  process.env.FIREBASE_SERVICE_ACCOUNT_PATH || './config/serviceAccountKey.json'
);

if (!admin.apps.length) {
  if (fs.existsSync(serviceAccountPath)) {
    const serviceAccount = require(serviceAccountPath);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    console.log('Firebase Admin SDK initialized');
  } else {
    console.warn(
      'WARNING: serviceAccountKey.json not found. Google sign-in verification disabled.'
    );
  }
}

module.exports = admin;