"use client";

import type { InitParameters, YandexMetrica } from "@yametrica/core";
import { useEffect, useEffectEvent } from "react";
import { useYandexMetrica } from "./useYandexMetrica";

export function YandexMetricaInit(props: Partial<InitParameters>) {
    const metrica = useYandexMetrica();

    const init = useEffectEvent((client: YandexMetrica) => {
        client.init(props);
    });

    useEffect(() => {
        init(metrica);
    }, [metrica]);

    return null;
}
