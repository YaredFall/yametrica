"use client";

import type { InitParameters } from "@yametrica/core";
import { useEffect, useRef } from "react";
import { useYandexMetrica } from "./useYandexMetrica";

export function YandexMetricaInit(props: Partial<InitParameters>) {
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
