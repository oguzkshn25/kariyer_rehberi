import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value && process.env.NODE_ENV === "production") {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value ?? "";
}

function optional(name: string): string {
  return process.env[name] ?? "";
}

export const env = {
  isProduction: process.env.NODE_ENV === "production",
  databaseUrl: required("DATABASE_URL"),
  ownerUnionId: process.env.OWNER_UNION_ID ?? "",
  firebaseApiKey: optional("VITE_FIREBASE_API_KEY"),
  firebaseAuthDomain: optional("VITE_FIREBASE_AUTH_DOMAIN"),
  firebaseProjectId: optional("VITE_FIREBASE_PROJECT_ID"),
  firebaseStorageBucket: optional("VITE_FIREBASE_STORAGE_BUCKET"),
  firebaseDatabaseUrl: optional("VITE_FIREBASE_DATABASE_URL"),
  firebaseAppId: optional("VITE_FIREBASE_APP_ID"),
};
