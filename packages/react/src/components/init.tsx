"use client";

import type { InitParameters } from "@yametrica/core";
import { useEffect, useRef } from "react";
import { useYandexECommerce } from "../use-yandex-e-commerce";
import { useYandexMetrica } from "../use-yandex-metrica";

export type InitProps = InitParameters;

export function Init(props: InitProps) {
    const metrica = useYandexMetrica();
    const eCommerce = useYandexECommerce();
    const options: InitParameters =
        props.ecommerce === true ? { ...props, ecommerce: eCommerce._options.dataLayerName } : props;
    const optionsRef = useRef(options);

    useEffect(() => {
        optionsRef.current = options;
    });

    useEffect(() => {
        metrica.init(optionsRef.current);
    }, [metrica]);

    return null;
}
Init.displayName = "YandexMetrica.Init";
