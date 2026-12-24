/** biome-ignore-all lint/suspicious/noExplicitAny: Who knows the spec? */
declare global {
    interface Window {
        ym?: ((...args: any[]) => void) & { a?: any[]; l?: number };
    }
}

export type ClientID = string | number;

export interface VisitParameters {
    order_price?: number;
    currency?: string;

    [key: string]: any;
}

export interface UserParameters {
    UserID?: string | number;

    [key: string]: any;
}

/** @see https://yandex.ru/support/metrica/code/counter-initialize.html */
export interface InitParameters {
    /** Accurate bounce rate. Can be a boolean or a timeout in milliseconds. */
    accurateTrackBounce?: boolean | number;
    /** Record iframe content without a counter in the child window. */
    childIframe?: boolean;
    /** Collect data for the click map. */
    clickmap?: boolean;
    /** Disable automatic hit sending when initializing the counter. */
    defer?: boolean;
    /** Collect e-commerce data. Pass `true`, a custom dataLayer name, or an array container. */
    ecommerce?: boolean | string | unknown[];
    /** Experiment parameters string. */
    experiments?: string;
    /**
     * Visit parameters passed during counter initialization.
     *
     * To pass visit parameters at any other time, use the `params` method.
     */
    params?: VisitParameters | VisitParameters[];
    /** Custom referrer URL for the initial hit. */
    referrer?: string;
    /** Record page titles. Set to `false` if titles may contain private data. */
    sendTitle?: boolean;
    /** Enable server-side rendering compatibility mode. */
    ssr?: boolean;
    /** Track URL hash changes in the browser address bar. */
    trackHash?: boolean;
    /** Track clicks on external links. */
    trackLinks?: boolean;
    /** Fire a custom event when the counter is ready. */
    triggerEvent?: boolean;
    /** Trusted parent window domains for recording child iframe content. */
    trustedDomains?: string[];
    /** Counter type. Set to `1` for Yandex Advertising Network (YAN). */
    type?: number;
    /** Custom page URL for the initial hit. */
    url?: string;
    /**
     * User parameters passed during counter initialization.
     *
     * To pass user parameters at any other time, use the `userParams` method.
     */
    userParams?: UserParameters;
    /** Prevent page indexing by Yandex search robots. */
    ut?: "noindex";
    /** Enable Session Replay (Webvisor). */
    webvisor?: boolean;
}

export interface HitOptions<CTX = unknown> {
    /** Invoked after the request is sent. Not called when the client is disabled (`enabled: false`). */
    callback?: (this: CTX) => void;
    ctx?: CTX;
    params?: VisitParameters;
    referer?: string;
    title?: string;
}

export interface People {
    email?: string;
    phone_number?: string;
    first_name?: string;
    last_name?: string;
    yandex_cid?: string | number;
    home_address?: {
        street?: string;
        city?: string;
        region?: string;
        postal_code?: string | number;
        country?: string;
    };
}
