import type { MetricaMethods } from "./methods";
import type { ClientID, HitOptions, InitParameters, People, UserParameters, VisitParameters } from "./types";
import { ym } from "./ym";

export type YandexMetricaParams = {
    clientID: ClientID;
    /** Enable console log on method calls @default false */
    debug?: boolean;
    /** Enable sending data to Yandex Metrica @default true */
    enabled?: boolean;
};

export type YandexMetrica = {
    [MetricaMethods.Init]: (options?: InitParameters) => void;
    [MetricaMethods.AddFileExtension]: (extensions: string | string[]) => void;
    [MetricaMethods.ExtLink]: <CTX = unknown>(url: string, options?: Omit<HitOptions<CTX>, "referer">) => void;
    [MetricaMethods.File]: <CTX = unknown>(url: string, options?: HitOptions<CTX>) => void;
    [MetricaMethods.FirstPartyParams]: (people: People) => void;
    [MetricaMethods.FirstPartyParamsHashed]: (people: People) => void;
    [MetricaMethods.GetClientID]: (cb: (clientID: string) => void) => void;
    [MetricaMethods.Hit]: <CTX = unknown>(url?: string, options?: HitOptions<CTX>) => void;
    [MetricaMethods.NotBounce]: <CTX = unknown>(options?: Pick<HitOptions<CTX>, "ctx" | "callback">) => void;
    [MetricaMethods.Params]: <CTX = unknown>(
        params: VisitParameters | VisitParameters[],
        callback?: (this: CTX) => void,
        ctx?: CTX,
    ) => void;
    [MetricaMethods.ReachGoal]: <CTX = unknown>(
        target: string,
        params?: VisitParameters,
        callback?: (this: CTX) => void,
        ctx?: CTX,
    ) => void;
    [MetricaMethods.SetUserID]: (userId: string) => void;
    [MetricaMethods.UserParams]: (params: UserParameters) => void;
};

export function createYandexMetrica({ clientID, debug = false, enabled = true }: YandexMetricaParams): YandexMetrica {
    const call =
        (method: MetricaMethods) =>
        (...args: unknown[]) => {
            if (debug) console.log(`[yandex-metrica] (${clientID}) ${method}:`, ...args);

            if (enabled) ym(clientID, method, ...args);
        };

    return {
        init: call("init"),
        addFileExtension: call("addFileExtension"),
        extLink: call("extLink"),
        file: call("file"),
        firstPartyParams: call("firstPartyParams"),
        firstPartyParamsHashed: call("firstPartyParamsHashed"),
        getClientID: call("getClientID"),
        hit: call("hit"),
        notBounce: call("notBounce"),
        params: call("params"),
        reachGoal: call("reachGoal"),
        setUserID: call("setUserID"),
        userParams: call("userParams"),
    };
}
