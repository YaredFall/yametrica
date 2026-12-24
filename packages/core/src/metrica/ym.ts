import type { MetricaMethods } from "./methods";
import type { ClientID } from "./types";

export function ym<M extends MetricaMethods>(clientID: ClientID, method: M, ...args: unknown[]) {
    if (typeof window === "undefined" || !window.ym) return console.error("[yandex-metrica] Script is not loaded!");

    window.ym(clientID, method, ...args);
}
