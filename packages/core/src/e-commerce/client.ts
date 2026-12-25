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

export type YandexECommerceOptions = Readonly<Required<YandexECommerceParams>>;

export type YandexECommerceClient = {
    /** @internal */
    readonly _options: YandexECommerceOptions;
    impressions: (products: ProductField[], currencyCode?: CurrencyCode) => void;
    click: (
        data: { actionField?: Partial<ActionField>; products: ProductField[] },
        currencyCode?: CurrencyCode,
    ) => void;
    detail: (
        data: { actionField?: Partial<ActionField>; products: ProductField[] },
        currencyCode?: CurrencyCode,
    ) => void;
    add: (data: { actionField?: Partial<ActionField>; products: ProductField[] }, currencyCode?: CurrencyCode) => void;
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
}: YandexECommerceParams = {}): YandexECommerceClient {
    const options: YandexECommerceOptions = { debug, enabled, defaultCurrencyCode, dataLayerName };

    const push = (action: ECommerceAction) => (data: unknown, currencyCode?: CurrencyCode) => {
        const container = { ecommerce: { currencyCode: currencyCode ?? defaultCurrencyCode, [action]: data } };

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

    return {
        _options: options,
        impressions: push("impressions"),
        click: push("click"),
        detail: push("detail"),
        add: push("add"),
        remove: push("remove"),
        purchase: push("purchase"),
        promoView: push("promoView"),
        promoClick: push("promoClick"),
    };
}
