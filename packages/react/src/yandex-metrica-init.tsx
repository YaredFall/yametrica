"use client";

import type { InitParameters } from "@yametrica/core";
import { useEffect, useRef } from "react";
import { useYandexMetrica } from "./use-yandex-metrica";

export type YandexMetricaInitProps = InitParameters;

export function YandexMetricaInit(props: YandexMetricaInitProps) {
    const metrica = useYandexMetrica();
    const propsRef = useRef(props);

    useEffect(() => {
        propsRef.current = props;
    });

    useEffect(() => {
        metrica.init(propsRef.current);
    }, [metrica]);

    return null;
}
