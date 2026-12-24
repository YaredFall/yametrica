"use client";

import {
    createYandexECommerce,
    createYandexMetrica,
    type YandexECommerceParams,
    type YandexMetricaParams,
} from "@yametrica/core";
import { type PropsWithChildren, useMemo } from "react";
import { YandexMetricaContextProvider } from "./context";

interface YandexMetricaProviderProps extends PropsWithChildren, YandexMetricaParams, YandexECommerceParams {
    /** @default false */
    enabled: boolean;
}

export function YandexMetricaProvider({
    children,
    clientID,
    debug = false,
    enabled = false,
    defaultCurrencyCode = "RUB",
    dataLayerName = "dataLayer",
}: YandexMetricaProviderProps) {
    const context = useMemo(
        () => ({
            clientID,
            enabled,
            debug,
            defaultCurrencyCode,
            dataLayerName,
            metrica: createYandexMetrica({ clientID, debug, enabled }),
            eCommerce: createYandexECommerce({ debug, enabled, defaultCurrencyCode, dataLayerName }),
        }),
        [clientID, debug, enabled, defaultCurrencyCode, dataLayerName],
    );

    return <YandexMetricaContextProvider value={context}>{children}</YandexMetricaContextProvider>;
}
