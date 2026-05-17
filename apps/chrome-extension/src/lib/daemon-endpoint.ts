import { DEFAULT_DAEMON_PORT, loadSettings } from "./settings";

/**
 * The daemon only ever listens on loopback; the extension can't reach any
 * other host from a service worker anyway. Only the port is configurable
 * (see {@link import("./settings").Settings.daemonPort}).
 */
const DAEMON_HOST = "127.0.0.1";

/** `http://127.0.0.1:<configured-port>` — no trailing slash. */
export async function daemonOrigin(): Promise<string> {
  const { daemonPort } = await loadSettings();
  return `http://${DAEMON_HOST}:${daemonPort}`;
}

/** Join a path onto the configured daemon origin. `path` should start with `/`. */
export async function daemonUrl(path: string): Promise<string> {
  const origin = await daemonOrigin();
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

export { DEFAULT_DAEMON_PORT };
