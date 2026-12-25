"use client";

import { useYandexMetrica } from "@yametrica/react";
import { type ReadonlyURLSearchParams, usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

export function RouteTracking() {
    const metrica = useYandexMetrica();
    const pathname: string | null = usePathname();
    const searchParams: ReadonlyURLSearchParams | null = useSearchParams();
    const prevUrlRef = useRef<string | undefined>(undefined);

    const query = searchParams?.toString() ?? "";

    // biome-ignore lint/correctness/useExhaustiveDependencies: query triggers re-tracking when only search params change
    useEffect(() => {
        if (!pathname) return;

        const fullPath = `${window.location.pathname}${window.location.search}`;
        const url = `${window.location.origin}${fullPath}`;
        const referer = prevUrlRef.current;

        if (referer === url) return;

        if (referer) metrica.hit(fullPath, { referer });
        else metrica.hit(fullPath);

        prevUrlRef.current = url;
    }, [metrica, pathname, query]);

    return null;
}
RouteTracking.displayName = "YandexMetrica.RouteTracking";
