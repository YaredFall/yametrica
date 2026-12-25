"use client";

import {
    createYandexECommerce,
    createYandexMetrica,
    type InitParameters,
    type YandexECommerceParams,
    type YandexMetricaClient,
    type YandexMetricaParams,
} from "@yametrica/core";
import { type PropsWithChildren, useEffect, useMemo, useRef } from "react";
import { YandexECommerceContextProvider, YandexMetricaContextProvider } from "../context";

export type ProviderProps = PropsWithChildren<
    YandexMetricaParams & InitParameters & Pick<YandexECommerceParams, "defaultCurrencyCode">
>;

function MetricaInit({ metrica, options }: { metrica: YandexMetricaClient; options: InitParameters }) {
    const optionsRef = useRef(options);

    useEffect(() => {
        optionsRef.current = options;
    });

    useEffect(() => {
        metrica.init(optionsRef.current);
    }, [metrica]);

    return null;
}

export function Provider({ children, clientID, debug, enabled, defaultCurrencyCode, ...initParams }: ProviderProps) {
    const { ecommerce } = initParams;
    const metrica = useMemo(() => createYandexMetrica({ clientID, debug, enabled }), [clientID, debug, enabled]);
    const eCommerce = useMemo(
        () =>
            createYandexECommerce({
                debug: debug && Boolean(ecommerce),
                enabled: Boolean(ecommerce) && metrica._options.enabled,
                defaultCurrencyCode,
                dataLayerName: typeof ecommerce === "string" ? ecommerce : undefined,
            }),
        [ecommerce, debug, metrica._options.enabled, defaultCurrencyCode],
    );

    return (
        <YandexMetricaContextProvider value={metrica}>
            <YandexECommerceContextProvider value={eCommerce}>
                <MetricaInit metrica={metrica} options={initParams} />
                {children}
            </YandexECommerceContextProvider>
        </YandexMetricaContextProvider>
    );
}
Provider.displayName = "YandexMetrica.Provider";
