"use client";

import { createYandexMetricaScript } from "@yametrica/core";
import { useYandexMetrica } from "@yametrica/react";
import Script from "next/script";
import type { ComponentProps } from "react";

export interface YandexMetricaScriptProps
    extends Omit<ComponentProps<typeof Script>, "children" | "src" | "dangerouslySetInnerHTML"> {
    tagSrc?: string;
}

/**
 * Creates Yandex Metrica script tag using `next/script`
 *
 * _Will not be rendered when metrica is disabled_
 */
export function YandexMetricaScript({ tagSrc, ...props }: YandexMetricaScriptProps) {
    const metrica = useYandexMetrica();

    if (!metrica._options.enabled) return null;

    return (
        <Script id={"yandex-metrica"} strategy={"afterInteractive"} {...props}>
            {createYandexMetricaScript(tagSrc)}
        </Script>
    );
}
