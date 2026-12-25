"use client";

import { createYandexMetricaScript } from "@yametrica/core";
import type { ComponentProps } from "react";
import { useYandexMetrica } from "../use-yandex-metrica";

export interface ScriptProps extends Omit<ComponentProps<"script">, "children" | "src" | "dangerouslySetInnerHTML"> {
    tagSrc?: string;
}

/**
 * Creates Yandex Metrica `script` tag
 *
 * _Will not be rendered when metrica is disabled_
 */
export function Script({ tagSrc, ...props }: ScriptProps) {
    const metrica = useYandexMetrica();

    if (!metrica._options.enabled) return null;

    return (
        <script
            id={"yandex-metrica"}
            {...props}
            // biome-ignore lint/security/noDangerouslySetInnerHtml: safe
            dangerouslySetInnerHTML={{
                __html: createYandexMetricaScript(tagSrc),
            }}
        />
    );
}
Script.displayName = "YandexMetrica.Script";
