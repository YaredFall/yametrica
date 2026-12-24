/** ISO 4217 currency code */
export type CurrencyCode =
    | "AED"
    | "AFN"
    | "ALL"
    | "AMD"
    | "ANG"
    | "AOA"
    | "ARS"
    | "AUD"
    | "AWG"
    | "AZN"
    | "BAM"
    | "BBD"
    | "BDT"
    | "BGN"
    | "BHD"
    | "BIF"
    | "BMD"
    | "BND"
    | "BOB"
    | "BOV"
    | "BRL"
    | "BSD"
    | "BTN"
    | "BWP"
    | "BYN"
    | "BZD"
    | "CAD"
    | "CDF"
    | "CHE"
    | "CHF"
    | "CHW"
    | "CLF"
    | "CLP"
    | "CNY"
    | "COP"
    | "COU"
    | "CRC"
    | "CUP"
    | "CVE"
    | "CZK"
    | "DJF"
    | "DKK"
    | "DOP"
    | "DZD"
    | "EGP"
    | "ERN"
    | "ETB"
    | "EUR"
    | "FJD"
    | "FKP"
    | "GBP"
    | "GEL"
    | "GHS"
    | "GIP"
    | "GMD"
    | "GNF"
    | "GTQ"
    | "GYD"
    | "HKD"
    | "HNL"
    | "HTG"
    | "HUF"
    | "IDR"
    | "ILS"
    | "INR"
    | "IQD"
    | "IRR"
    | "ISK"
    | "JMD"
    | "JOD"
    | "JPY"
    | "KES"
    | "KGS"
    | "KHR"
    | "KMF"
    | "KPW"
    | "KRW"
    | "KWD"
    | "KYD"
    | "KZT"
    | "LAK"
    | "LBP"
    | "LKR"
    | "LRD"
    | "LSL"
    | "LYD"
    | "MAD"
    | "MDL"
    | "MGA"
    | "MKD"
    | "MMK"
    | "MNT"
    | "MOP"
    | "MRU"
    | "MUR"
    | "MVR"
    | "MWK"
    | "MXN"
    | "MXV"
    | "MYR"
    | "MZN"
    | "NAD"
    | "NGN"
    | "NIO"
    | "NOK"
    | "NPR"
    | "NZD"
    | "OMR"
    | "PAB"
    | "PEN"
    | "PGK"
    | "PHP"
    | "PKR"
    | "PLN"
    | "PYG"
    | "QAR"
    | "RON"
    | "RSD"
    | "RUB"
    | "RWF"
    | "SAR"
    | "SBD"
    | "SCR"
    | "SDG"
    | "SEK"
    | "SGD"
    | "SHP"
    | "SLE"
    | "SOS"
    | "SRD"
    | "SSP"
    | "STN"
    | "SVC"
    | "SYP"
    | "SZL"
    | "THB"
    | "TJS"
    | "TMT"
    | "TND"
    | "TOP"
    | "TRY"
    | "TTD"
    | "TWD"
    | "TZS"
    | "UAH"
    | "UGX"
    | "USD"
    | "USN"
    | "UYI"
    | "UYU"
    | "UYW"
    | "UZS"
    | "VED"
    | "VES"
    | "VND"
    | "VUV"
    | "WST"
    | "XAF"
    | "XCD"
    | "XCG"
    | "XDR"
    | "XOF"
    | "XPF"
    | "XSU"
    | "XUA"
    | "YER"
    | "ZAR"
    | "ZMW"
    | "ZWG";

/**
 * @see https://yandex.ru/support/metrica/ecommerce/data.html#about__action_data
 */
export type ActionField = {
    /** Unique purchase/order identifier. */
    id: string;
    /** Store or affiliation name where the transaction occurred. */
    affiliation?: string;
    /** Promo code associated with the entire purchase. */
    coupon?: string;
    /** Goal ID if this action corresponds to a Yandex Metrica goal. */
    goal_id?: number;
    /** Product list name (used e.g. for `click` or `detail` actions). */
    list?: string;
    /** Total transaction revenue. */
    revenue?: number;
    /** Shipping cost associated with the transaction. */
    shipping?: number;
    /** Tax amount associated with the transaction. */
    tax?: number;
};

type ProductFieldBase = {
    /** Brand or trademark associated with the product. Example: `"Yandex"` */
    brand?: string;
    /**
     * Product category hierarchy (up to 5 levels separated by `/`).
     * Example: `"Clothing/Men's clothing/T-shirts"`
     */
    category?: string;
    /** Promo code associated with the product. Example: `"PARTNER_SITE_15"` */
    coupon?: string;
    /** Numeric discount amount for the product. */
    discount?: number;
    /**
     * Name of the list where the product was shown.
     * Include this across follow-up events to evaluate list performance.
     */
    list?: string;
    /** Position of the product in the list. Example: `2` */
    position?: number;
    /** Unit price of the product. */
    price?: number;
    /** Quantity of product units. */
    quantity?: number;
    /** Product variant. Example: `"Red"` */
    variant?: string;
};

/** @see https://yandex.ru/support/metrica/ecommerce/data.html#about__product_data */
export type ProductField = ProductFieldBase &
    (
        | {
              /**
               * Product identifier (e.g. SKU).
               *
               * **Either `id` or `name` is required.**
               */
              id: string;
              /**
               * Product name (e.g. `"T-shirt"`).
               *
               * **Either `id` or `name` is required.**
               */
              name?: string;
          }
        | {
              /**
               * Product identifier (e.g. SKU).
               *
               * **Either `id` or `name` is required.**
               */
              id?: string;
              /**
               * Product name (e.g. `"T-shirt"`).
               *
               * **Either `id` or `name` is required.**
               */
              name: string;
          }
    );

export type PromoField = {
    /** Promo campaign identifier. */
    id: string;
    /** Promo campaign name. */
    name?: string;
    /** Ad banner creative name. */
    creative?: string;
    /** Ad banner slot name. */
    creative_slot?: string;
    /** Ad banner position. */
    position?: string;
};
