"use client";

import {
    createYandexECommerce,
    createYandexMetrica,
    type YandexECommerceParams,
    type YandexMetricaParams,
} from "@yametrica/core";
import { type PropsWithChildren, useMemo } from "react";
import { YandexMetricaContextProvider } from "./context";

export interface YandexMetricaProviderProps extends PropsWithChildren, YandexMetricaParams, YandexECommerceParams {
    /**
     * Enable sending data to Yandex Metrica.
     *
     * When `false`, method calls are no-ops and callbacks (`callback` options and `getClientID`) are not invoked.
     *
     * @default false
     */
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
    const metrica = useMemo(() => createYandexMetrica({ clientID, debug, enabled }), [clientID, debug, enabled]);
    const eCommerce = useMemo(
        () => createYandexECommerce({ debug, enabled, defaultCurrencyCode, dataLayerName }),
        [debug, enabled, defaultCurrencyCode, dataLayerName],
    );
    const context = useMemo(
        () => ({
            clientID,
            enabled,
            debug,
            defaultCurrencyCode,
            dataLayerName,
            metrica,
            eCommerce,
        }),
        [clientID, enabled, debug, defaultCurrencyCode, dataLayerName, metrica, eCommerce],
    );

    return <YandexMetricaContextProvider value={context}>{children}</YandexMetricaContextProvider>;
}
