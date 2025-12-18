# Absolute Path Examples

This project now supports absolute path imports using the `@` prefix and other aliases.

## Available Aliases

### New Standard Aliases (Recommended)
- `@/*` - Points to `./app/*`
- `@components/*` - Points to `./app/component/*`
- `@screens/*` - Points to `./app/screen/*`
- `@assets/*` - Points to `./app/asset/*`
- `@navigation/*` - Points to `./app/navigation/*`
- `@services/*` - Points to `./app/httpRequest/*`
- `@store/*` - Points to `./app/redux/*`
- `@helpers/*` - Points to `./app/helper/*`
- `@config/*` - Points to `./app/config/*`

### Legacy Aliases (Still Supported)
- `Component/*` - Points to `./app/component/*`
- `Screen/*` - Points to `./app/screen/*`
- `Asset/*` - Points to `./app/asset/*`
- `Navigation/*` - Points to `./app/navigation/*`
- `Request/*` - Points to `./app/httpRequest/*`
- `Store/*` - Points to `./app/redux/*`
- `Helper/*` - Points to `./app/helper/*`

## Usage Examples

### Import Components
```typescript
// Old way (relative paths)
import Button from '../../../app/component/btns/BtnLg';
import Header from '../../../app/component/headers/NavHeader';

// New way (absolute paths)
import Button from '@components/btns/BtnLg';
import Header from '@components/headers/NavHeader';

// Or using legacy alias
import Button from 'Component/btns/BtnLg';
```

### Import Screens
```typescript
// Old way
import HomeScreen from '../../app/screen/Home/index';
import LoginScreen from '../../app/screen/Login/index';

// New way
import HomeScreen from '@screens/Home/index';
import LoginScreen from '@screens/Login/index';

// Or using legacy alias
import HomeScreen from 'Screen/Home/index';
```

### Import Store/Redux
```typescript
// Old way
import store from '../../../app/redux/Store';
import { useAppDispatch } from '../../../app/redux/Hooks';

// New way
import store from '@store/Store';
import { useAppDispatch } from '@store/Hooks';

// Or using legacy alias
import store from 'Store/Store';
```

### Import Services/API
```typescript
// Old way
import { login } from '../../../app/httpRequest/Auth';
import { getDeliveries } from '../../../app/httpRequest/Delivery';

// New way
import { login } from '@services/Auth';
import { getDeliveries } from '@services/Delivery';

// Or using legacy alias
import { login } from 'Request/Auth';
```

### Import Helpers
```typescript
// Old way
import { formatDate } from '../../../app/helper/Functions';
import { Constants } from '../../../app/helper/Constants';

// New way
import { formatDate } from '@helpers/Functions';
import { Constants } from '@helpers/Constants';

// Or using legacy alias
import { formatDate } from 'Helper/Functions';
```

### Import Config
```typescript
// Old way
import colors from '../../../app/config/colors';
import theme from '../../../app/config/theme';

// New way
import colors from '@config/colors';
import theme from '@config/theme';
```

### Import from Root App Directory
```typescript
// Access any file in app directory using @ prefix
import something from '@/some/deep/file';
```

## Notes

1. Both new `@` aliases and legacy capitalized aliases work
2. TypeScript IntelliSense should work automatically with the tsconfig.json paths
3. You can gradually migrate to the new `@` aliases while keeping legacy ones
4. Always restart Metro bundler after changing path aliases
5. The aliases support `.js`, `.jsx`, `.ts`, `.tsx` extensions automatically

