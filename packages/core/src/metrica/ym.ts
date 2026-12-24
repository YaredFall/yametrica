import type { MetricaMethods } from "./methods";
import type { ClientID } from "./types";

export function ym<M extends MetricaMethods>(clientID: ClientID, method: M, ...args: unknown[]) {
    if (typeof window === "undefined") {
        return console.error("[yandex-metrica] Cannot call Yandex Metrica methods on the server!");
    }

    if (!window.ym) {
        const queue: unknown[][] = [];
        window.ym = Object.assign(
            (...callArgs: unknown[]) => {
                queue.push(callArgs);
            },
            { a: queue, l: Date.now() },
        );
    }

    window.ym(clientID, method, ...args);
}
