"use client";

import { useContext } from "react";
import { YandexMetricaContext } from "./context";

export function useYandexMetrica() {
    const metrica = useContext(YandexMetricaContext);
    if (!metrica) throw new Error("useYandexMetrica must be used within a YandexMetricaProvider");

    return metrica;
}
