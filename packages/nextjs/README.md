# @yametrica/nextjs

Integration of Yandex Metrica for Next.js apps (App Router only).

## Installation

```bash
#npm
npm i @yametrica/nextjs

#pnpm
pnpm i @yametrica/nextjs
```

## Usage

```tsx
import { YandexMetrica } from '@yametrica/nextjs';

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <YandexMetrica.Provider
            clientID="XXXXX"
            enabled={process.env.NODE_ENV === "production"}
            defer
            clickmap
            ecommerce
        >
            <YandexMetrica.Script />
            <YandexMetrica.Noscript />
            {/* Built-in route tracking component for client-side navigation */}
            <YandexMetrica.RouteTracking />
            {children}
        </YandexMetrica.Provider>
    );
}
```

> [!TIP]
> Individual components (`YandexMetricaProvider`, `YandexMetricaScript`, `YandexMetricaNoscript`, `YandexMetricaRouteTracking`) are also available as flat named exports.

> [!IMPORTANT]
> When using `<YandexMetrica.RouteTracking />`, pass `defer` to `<YandexMetrica.Provider defer ... />`. Otherwise, Yandex Metrica will send an automatic hit on initialization and `<YandexMetrica.RouteTracking />` will send a second hit for the initial page view.

> [!NOTE]
> You might need to wrap `<YandexMetrica.RouteTracking />` within a `<Suspense>` component in latest Next.js versions.

```tsx
import { useYandexMetrica, useYandexECommerce } from '@yametrica/nextjs';

function MyComponent() {
    const metrica = useYandexMetrica();
    const ecommerce = useYandexECommerce();
    
    const handleClick = () => {
        metrica.reachGoal('goal-name');
        ecommerce.add({ products: [ /* ... */ ] });
    };
    
    return (
        <button onClick={handleClick}>
            Click me
        </button>
    );
}
```

> [!NOTE]
> When `enabled` is `false` (or when `clientID` is missing), all client method calls are no-ops — `callback` options (e.g. on `hit`, `reachGoal`, `params`) and `getClientID` callbacks will not be invoked.

> [!NOTE]
> E-commerce tracking is disabled by default (all `useYandexECommerce()` calls are no-ops). Pass `ecommerce` (or `ecommerce="customDataLayer"`) and optionally `defaultCurrencyCode` on `<YandexMetrica.Provider>` to enable it.