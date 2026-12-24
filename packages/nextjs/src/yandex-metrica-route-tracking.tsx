"use client";

import { useYandexMetrica } from "@yametrica/react";
import { type ReadonlyURLSearchParams, usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

export function YandexMetricaRouteTracking() {
    const metrica = useYandexMetrica();
    const pathname: string | null = usePathname();
    const searchParams: ReadonlyURLSearchParams | null = useSearchParams();
    const prevUrlRef = useRef<string | undefined>(undefined);

    const query = searchParams?.toString() ?? "";

    useEffect(() => {
        if (!pathname) return;

        const fullPath = query ? `${pathname}?${query}` : pathname;
        const url = new URL(fullPath, window.location.origin).href;
        const referer = prevUrlRef.current;

        if (referer === url) return;

        if (referer) metrica.hit(fullPath, { referer });
        else metrica.hit(fullPath);

        prevUrlRef.current = url;
    }, [metrica, pathname, query]);

    return null;
}
