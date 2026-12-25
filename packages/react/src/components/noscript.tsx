"use client";

import { createYandexMetricaNoscript } from "@yametrica/core";
import { useYandexMetrica } from "../use-yandex-metrica";

/**
 * Creates Yandex Metrica `noscript` tag
 *
 * _Will not be rendered when metrica is disabled_
 */
export function Noscript() {
    const metrica = useYandexMetrica();

    if (!metrica._options.enabled) return null;

    return (
        <noscript
            // biome-ignore lint/security/noDangerouslySetInnerHtml: safe
            dangerouslySetInnerHTML={{
                __html: createYandexMetricaNoscript(metrica._options.clientID),
            }}
        />
    );
}
Noscript.displayName = "YandexMetrica.Noscript";
