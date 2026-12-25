"use client";

import type { YandexECommerce, YandexMetrica } from "@yametrica/core";
import { createContext } from "react";

export const YandexMetricaContext = createContext<YandexMetrica | null>(null);
export const YandexMetricaContextProvider = YandexMetricaContext.Provider;

export const YandexECommerceContext = createContext<YandexECommerce | null>(null);
export const YandexECommerceContextProvider = YandexECommerceContext.Provider;
