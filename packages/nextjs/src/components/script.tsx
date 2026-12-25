"use client";

import { createYandexMetricaScript } from "@yametrica/core";
import { useYandexMetrica } from "@yametrica/react";
import NextScript from "next/script";
import type { ComponentProps } from "react";

export interface ScriptProps
    extends Omit<ComponentProps<typeof NextScript>, "children" | "src" | "dangerouslySetInnerHTML"> {
    tagSrc?: string;
}

/**
 * Creates Yandex Metrica script tag using `next/script`
 *
 * _Will not be rendered when metrica is disabled_
 */
export function Script({ tagSrc, ...props }: ScriptProps) {
    const metrica = useYandexMetrica();

    if (!metrica._options.enabled) return null;

    return (
        <NextScript id={"yandex-metrica"} strategy={"afterInteractive"} {...props}>
            {createYandexMetricaScript(tagSrc)}
        </NextScript>
    );
}
Script.displayName = "YandexMetrica.Script";
