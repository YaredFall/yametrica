"use client";

import {
    createYandexECommerce,
    createYandexMetrica,
    type YandexECommerceParams,
    type YandexMetricaParams,
} from "@yametrica/core";
import { type PropsWithChildren, useMemo } from "react";
import { YandexECommerceContextProvider, YandexMetricaContextProvider } from "./context";

export type YandexMetricaProviderProps = PropsWithChildren<YandexMetricaParams & YandexECommerceParams>;

export function YandexMetricaProvider({
    children,
    clientID,
    debug,
    enabled,
    defaultCurrencyCode,
    dataLayerName,
}: YandexMetricaProviderProps) {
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
