export function hasDatabaseUrl() {
  return Boolean(process.env.DATABASE_URL);
}

export function requireDatabaseUrl() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured.");
  }

  return databaseUrl;
}
