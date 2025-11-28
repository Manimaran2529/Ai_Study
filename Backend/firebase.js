import admin from "firebase-admin";
import dotenv from "dotenv";
import fs from "fs";

// ✅ Explicitly load .env file
dotenv.config({ path: "./.env" });

console.log("🔍 ENV PATH:", process.env.FIREBASE_SERVICE_ACCOUNT_KEY);

if (!process.env.FIREBASE_SERVICE_ACCOUNT_KEY || !fs.existsSync(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)) {
  throw new Error("❌ Missing FIREBASE_SERVICE_ACCOUNT_KEY in .env or file not found");
}

const serviceAccount = JSON.parse(fs.readFileSync(process.env.FIREBASE_SERVICE_ACCOUNT_KEY, "utf8"));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

console.log("✅ Firebase initialized successfully!");

export { db };
