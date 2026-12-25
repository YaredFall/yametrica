# @yametrica/react

## Installation

```bash
#npm
npm i @yametrica/react

#pnpm
pnpm i @yametrica/react
```

## Usage

Integration of Yandex Metrica for React apps.

```tsx
import { YandexMetrica } from '@yametrica/react';

function App() {
    return (
        <YandexMetrica.Provider
            clientID="XXXXX"
            enabled={process.env.NODE_ENV === "production"}
            defer
            clickmap
            ecommerce
        >
            <YandexMetrica.Script />
            {/* your app */}
        </YandexMetrica.Provider>
    );
}
```

> [!TIP]
> Individual components (`YandexMetricaProvider`, `YandexMetricaScript`, `YandexMetricaNoscript`) are also available as flat named exports.

```tsx
import { useYandexMetrica, useYandexECommerce } from '@yametrica/react';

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

> [!IMPORTANT]
> When using client-side navigation, make sure to call `metrica.hit` on each navigation to track page views.

> [!NOTE]
> When `enabled` is `false` (or when `clientID` is missing), all client method calls are no-ops — `callback` options (e.g. on `hit`, `reachGoal`, `params`) and `getClientID` callbacks will not be invoked.

> [!NOTE]
> E-commerce tracking is disabled by default (all `useYandexECommerce()` calls are no-ops). Pass `ecommerce` (or `ecommerce="customDataLayer"`) and optionally `defaultCurrencyCode` on `<YandexMetrica.Provider>` to enable it.