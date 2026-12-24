import type { ECommerceAction } from "./actions";
import type { ActionField, CurrencyCode, ProductField, PromoField } from "./types";

export type YandexECommerceParams = {
    /** Enable console log on method calls @default false */
    debug?: boolean;
    /** Enable sending data to Yandex Metrica @default true */
    enabled?: boolean;
    /** @default "RUB" */
    defaultCurrencyCode?: CurrencyCode;
    /** Global dataLayer array name on `window` @default "dataLayer" */
    dataLayerName?: string;
};

export type YandexECommerce = {
    impressions: (products: ProductField[], currencyCode?: CurrencyCode) => void;
    click: (
        data: { actionField?: Partial<ActionField>; products: ProductField[] },
        currencyCode?: CurrencyCode,
    ) => void;
    detail: (
        data: { actionField?: Partial<ActionField>; products: ProductField[] },
        currencyCode?: CurrencyCode,
    ) => void;
    add: (
        data: { actionField?: Partial<ActionField>; products: ProductField[] },
        currencyCode?: CurrencyCode,
    ) => void;
    remove: (
        data: { actionField?: Partial<ActionField>; products: ProductField[] },
        currencyCode?: CurrencyCode,
    ) => void;
    purchase: (data: { actionField: ActionField; products: ProductField[] }, currencyCode?: CurrencyCode) => void;
    promoView: (data: { promotions: PromoField[] }, currencyCode?: CurrencyCode) => void;
    promoClick: (data: { promotions: PromoField[] }, currencyCode?: CurrencyCode) => void;
};

export function createYandexECommerce({
    debug = false,
    enabled = true,
    defaultCurrencyCode = "RUB",
    dataLayerName = "dataLayer",
}: YandexECommerceParams = {}): YandexECommerce {
    return new Proxy({} as YandexECommerce, {
        get: (_, action: ECommerceAction) => {
            return (...args: Parameters<YandexECommerce[typeof action]>) => {
                const container = { ecommerce: { currencyCode: args[1] ?? defaultCurrencyCode, [action]: args[0] } };

                if (debug) console.log(`[yandex-metrica] ecommerce ${action}`, container);

                if (!enabled) return;

                if (typeof window === "undefined") {
                    return console.error("[yandex-metrica] Cannot push to dataLayer on the server!");
                }

                const win = window as unknown as Record<string, unknown[] | undefined>;
                let dataLayer = win[dataLayerName];
                if (!dataLayer) {
                    dataLayer = [];
                    win[dataLayerName] = dataLayer;
                }
                dataLayer.push(container);
            };
        },
    });
}
