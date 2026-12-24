"use client";

import { createYandexMetricaScript } from "@yametrica/core";
import type { ComponentProps } from "react";
import { useYandexMetricaContext } from "./context";

export interface YandexMetricaScriptProps
    extends Omit<ComponentProps<"script">, "children" | "src" | "dangerouslySetInnerHTML"> {
    tagSrc?: string;
}

/**
 * Creates Yandex Metrica `script` tag
 *
 * _Will not be rendered when metrica is disabled_
 */
export function YandexMetricaScript({ tagSrc, ...props }: YandexMetricaScriptProps) {
    const context = useYandexMetricaContext("YandexMetricaScript");

    if (!context.enabled) return null;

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
