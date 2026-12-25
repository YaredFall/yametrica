"use client";

import type { ComponentProps } from "react";
import { useYandexMetrica } from "../use-yandex-metrica";
import { createYandexMetricaNoscript } from "@yametrica/core";

export type NoscriptProps = Omit<ComponentProps<"noscript">, "children" | "dangerouslySetInnerHTML">;

/**
 * Creates Yandex Metrica `noscript` tag
 *
 * _Will not be rendered when metrica is disabled_
 */
export function Noscript(props: NoscriptProps) {
    const metrica = useYandexMetrica();

    if (!metrica._options.enabled) return null;

    return (
        <noscript
            {...props}
            // biome-ignore lint/security/noDangerouslySetInnerHtml: safe
            dangerouslySetInnerHTML={{
                __html: createYandexMetricaNoscript(metrica._options.clientID),
            }}
        />
    );
}
Noscript.displayName = "YandexMetrica.Noscript";
