"use client";

import { useContext } from "react";
import { YandexECommerceContext } from "./context";

export function useYandexECommerce() {
    const eCommerce = useContext(YandexECommerceContext);
    if (!eCommerce) throw new Error("useYandexECommerce must be used within a YandexMetricaProvider");

    return eCommerce;
}
