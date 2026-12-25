"use client";

import {
    createYandexECommerce,
    createYandexMetrica,
    type YandexECommerceParams,
    type YandexMetricaParams,
} from "@yametrica/core";
import { type PropsWithChildren, useMemo } from "react";
import { YandexECommerceContextProvider, YandexMetricaContextProvider } from "../context";

export type ProviderProps = PropsWithChildren<YandexMetricaParams & YandexECommerceParams>;

export function Provider({ children, clientID, debug, enabled, defaultCurrencyCode, dataLayerName }: ProviderProps) {
    const metrica = useMemo(() => createYandexMetrica({ clientID, debug, enabled }), [clientID, debug, enabled]);
    const eCommerce = useMemo(
        () => createYandexECommerce({ debug, enabled: metrica._options.enabled, defaultCurrencyCode, dataLayerName }),
        [debug, metrica._options.enabled, defaultCurrencyCode, dataLayerName],
    );

    return (
        <YandexMetricaContextProvider value={metrica}>
            <YandexECommerceContextProvider value={eCommerce}>{children}</YandexECommerceContextProvider>
        </YandexMetricaContextProvider>
    );
}
Provider.displayName = "YandexMetrica.Provider";
