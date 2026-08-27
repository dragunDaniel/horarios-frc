import { getRequestContext } from "@cloudflare/next-on-pages";
import type { D1Database } from "@cloudflare/workers-types";

// Interfaz para definir nuestro entorno en Cloudflare
interface CloudflareEnv {
  DB: D1Database;
  [key: string]: any;
}

export function getDB(): D1Database {
  let env: CloudflareEnv;
  try {
    env = getRequestContext().env as unknown as CloudflareEnv;
  } catch (e) {
    env = typeof process !== 'undefined' ? process.env as unknown as CloudflareEnv : {} as CloudflareEnv;
  }

  if (!env || !env.DB) {
    throw new Error("Base de datos (D1) no encontrada en el entorno.");
  }

  return env.DB;
}
