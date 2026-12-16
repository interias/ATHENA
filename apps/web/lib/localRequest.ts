export function isLocalRequest(headers: Headers): boolean {
  const port = process.env.ATHENA_WEB_PORT ?? "3000";
  const suffix = port === "80" ? "" : `:${port}`;
  const host = headers.get("host")?.toLowerCase();
  return (host === `127.0.0.1${suffix}` || host === `localhost${suffix}`)
    && headers.get("origin") === `http://${host}`;
}
