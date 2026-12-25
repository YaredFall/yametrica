"use client";

import type { YandexECommerceClient, YandexMetricaClient } from "@yametrica/core";
import { createContext } from "react";

export const YandexMetricaContext = createContext<YandexMetricaClient | null>(null);
export const YandexMetricaContextProvider = YandexMetricaContext.Provider;

export const YandexECommerceContext = createContext<YandexECommerceClient | null>(null);
export const YandexECommerceContextProvider = YandexECommerceContext.Provider;
