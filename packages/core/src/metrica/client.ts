import type { MetricaMethods } from "./methods";
import type { ClientID, HitOptions, InitParameters, People, UserParameters, VisitParameters } from "./types";
import { ym } from "./ym";

export type YandexMetricaParams = {
    /** Yandex Metrica counter ID. If `undefined` or empty, tracking is disabled. */
    clientID: ClientID | undefined;
    /** Enable console log on method calls @default false */
    debug?: boolean;
    /**
     * Enable sending data to Yandex Metrica.
     *
     * When `false` (or when `clientID` is missing), method calls are no-ops and callbacks (`callback` options and `getClientID`) are not invoked.
     *
     * @default true
     */
    enabled?: boolean;
};

export type YandexMetricaOptions =
    | {
          readonly clientID: ClientID;
          readonly debug: boolean;
          readonly enabled: true;
      }
    | {
          readonly clientID: ClientID | undefined;
          readonly debug: boolean;
          readonly enabled: false;
      };

export type YandexMetricaClient = {
    /** @internal */
    readonly _options: YandexMetricaOptions;
    [MetricaMethods.Init]: (options?: InitParameters) => void;
    [MetricaMethods.AddFileExtension]: (extensions: string | string[]) => void;
    [MetricaMethods.ExtLink]: <CTX = unknown>(url: string, options?: Omit<HitOptions<CTX>, "referer">) => void;
    [MetricaMethods.File]: <CTX = unknown>(url: string, options?: HitOptions<CTX>) => void;
    [MetricaMethods.FirstPartyParams]: (people: People) => void;
    [MetricaMethods.FirstPartyParamsHashed]: (people: People) => void;
    /** Note: `cb` is not invoked when the client is disabled (`enabled: false`). */
    [MetricaMethods.GetClientID]: (cb: (clientID: string) => void) => void;
    [MetricaMethods.Hit]: <CTX = unknown>(url?: string, options?: HitOptions<CTX>) => void;
    [MetricaMethods.NotBounce]: <CTX = unknown>(options?: Pick<HitOptions<CTX>, "ctx" | "callback">) => void;
    /** Note: `callback` is not invoked when the client is disabled (`enabled: false`). */
    [MetricaMethods.Params]: <CTX = unknown>(
        params: VisitParameters | VisitParameters[],
        callback?: (this: CTX) => void,
        ctx?: CTX,
    ) => void;
    /** Note: `callback` is not invoked when the client is disabled (`enabled: false`). */
    [MetricaMethods.ReachGoal]: <CTX = unknown>(
        target: string,
        params?: VisitParameters,
        callback?: (this: CTX) => void,
        ctx?: CTX,
    ) => void;
    [MetricaMethods.SetUserID]: (userId: string) => void;
    [MetricaMethods.UserParams]: (params: UserParameters) => void;
};

export function createYandexMetrica({
    clientID,
    debug = false,
    enabled = true,
}: YandexMetricaParams): YandexMetricaClient {
    const options: YandexMetricaOptions =
        enabled && clientID ? { clientID, debug, enabled: true } : { clientID, debug, enabled: false };

    const call =
        (method: MetricaMethods) =>
        (...args: unknown[]) => {
            if (debug) console.log(`[yandex-metrica] (${clientID || "no-id"}) ${method}:`, ...args);

            if (options.enabled) ym(options.clientID, method, ...args);
        };

    return {
        _options: options,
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
