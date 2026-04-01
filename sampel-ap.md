<!-- 🥞 fln 1.2.0 -->

# Codebase Snapshot: sampel-ap

Generated: 2026-04-01 18:16  
Files: 97 | Directories: 24

---

## Directory Tree
```text
├── README.md
├── SampleApp.sln
├── sampleapp-react
│   ├── README.md
│   ├── eslint.config.js
│   ├── package.json
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   ├── vite.config.ts
│   ├── index.html
│   ├── public
│   │   ├── favicon.svg
│   │   └── icons.svg
│   └── src
│       ├── App.css
│       ├── App.tsx
│       ├── index.css
│       ├── main.tsx
│       ├── types.ts
│       ├── api
│       │   ├── auth.ts
│       │   ├── client.ts
│       │   ├── users.ts
│       │   └── validation.ts
│       ├── assets
│       │   ├── hero.png
│       │   ├── react.svg
│       │   └── vite.svg
│       ├── components
│       │   ├── ButtonLoader.tsx
│       │   ├── ErrorMessage.tsx
│       │   ├── FormDebug.tsx
│       │   ├── FormInput.tsx
│       │   ├── GlobalLoader.tsx
│       │   ├── Header.tsx
│       │   ├── LoadingSpinner.tsx
│       │   ├── LoginForm.tsx
│       │   ├── PaginationControls.tsx
│       │   ├── PasswordStrength.tsx
│       │   ├── ProtectedRoute.tsx
│       │   ├── RegisterForm.tsx
│       │   ├── SearchBar.tsx
│       │   ├── SortableTableHeader.tsx
│       │   ├── UsersTable.tsx
│       │   └── guards
│       │       ├── AuthGuard.tsx
│       │       ├── ConfirmDialog.tsx
│       │       └── PreventUnsavedChanges.tsx
│       ├── contexts
│       │   ├── AuthContext.tsx
│       │   └── LoadingContext.tsx
│       ├── hooks
│       │   ├── useDebounce.ts
│       │   ├── usePagination.ts
│       │   ├── usePreventUnsavedChanges.ts
│       │   ├── useSearch.ts
│       │   ├── useSort.ts
│       │   └── useUsers.ts
│       ├── pages
│       │   ├── EditProfilePage.tsx
│       │   ├── GuardDemoPage.tsx
│       │   ├── HomePage.tsx
│       │   ├── LoadingDemoPage.tsx
│       │   ├── LoginPage.tsx
│       │   ├── NotFoundPage.tsx
│       │   ├── ProfilePage.tsx
│       │   ├── RegisterPage.tsx
│       │   ├── ServerErrorPage.tsx
│       │   ├── TableDemoPage.tsx
│       │   └── UsersPage.tsx
│       └── utils
│           └── validators.ts
└── SampleApp.API
    ├── appsettings.json
    ├── Program.cs
    ├── SampleApp.API.csproj
    ├── Controllers
    │   ├── RolesController.cs
    │   ├── SeedController.cs
    │   ├── TokenController.cs
    │   └── UsersController.cs
    ├── Data
    │   └── SampleAppContext.cs
    ├── Dto
    │   └── UserDto.cs
    ├── Entities
    │   ├── Base.cs
    │   ├── Relation.cs
    │   ├── Role.cs
    │   └── User.cs
    ├── Extensions
    │   └── JwtServices.cs
    ├── Interfaces
    │   ├── IRoleRepository.cs
    │   ├── ITokenService.cs
    │   └── IUserRepository.cs
    ├── Migrations
    │   ├── 20251126075923_Init.cs
    │   ├── 20251126075923_Init.Designer.cs
    │   ├── 20251126080029_AddLoginAndPasswordToUsers.cs
    │   ├── 20251126080029_AddLoginAndPasswordToUsers.Designer.cs
    │   ├── 20251126093003_TokenToUsers.cs
    │   ├── 20251126093003_TokenToUsers.Designer.cs
    │   ├── 20251126114946_AddTokenToUsers.cs
    │   ├── 20251126114946_AddTokenToUsers.Designer.cs
    │   ├── 20260331095158_Relation.cs
    │   ├── 20260331095158_Relation.Designer.cs
    │   └── SampleAppContextModelSnapshot.cs
    ├── Properties
    │   └── launchSettings.json
    ├── Repositories
    │   ├── RoleMemoryRepository.cs
    │   ├── UsersMemoryRepository.cs
    │   └── UsersRepository.cs
    ├── Services
    │   └── TokenService.cs
    └── Validations
        ├── RoleValidator.cs
        └── UserValidator.cs
```

---

## Source Files

### README.md
```md
# SampleApp - приложение для обмена сообщениями
```

### SampleApp.sln
```sln
﻿
Microsoft Visual Studio Solution File, Format Version 12.00
# Visual Studio Version 17
VisualStudioVersion = 17.0.31903.59
MinimumVisualStudioVersion = 10.0.40219.1
Project("{FAE04EC0-301F-11D3-BF4B-00C04F79EFBC}") = "SampleApp.API", "SampleApp.API\SampleApp.API.csproj", "{55D54012-6FC8-4D62-993C-1C07551B5D26}"
EndProject
Global
	GlobalSection(SolutionConfigurationPlatforms) = preSolution
		Debug|Any CPU = Debug|Any CPU
		Debug|x64 = Debug|x64
		Debug|x86 = Debug|x86
		Release|Any CPU = Release|Any CPU
		Release|x64 = Release|x64
		Release|x86 = Release|x86
	EndGlobalSection
	GlobalSection(ProjectConfigurationPlatforms) = postSolution
		{55D54012-6FC8-4D62-993C-1C07551B5D26}.Debug|Any CPU.ActiveCfg = Debug|Any CPU
		{55D54012-6FC8-4D62-993C-1C07551B5D26}.Debug|Any CPU.Build.0 = Debug|Any CPU
		{55D54012-6FC8-4D62-993C-1C07551B5D26}.Debug|x64.ActiveCfg = Debug|Any CPU
		{55D54012-6FC8-4D62-993C-1C07551B5D26}.Debug|x64.Build.0 = Debug|Any CPU
		{55D54012-6FC8-4D62-993C-1C07551B5D26}.Debug|x86.ActiveCfg = Debug|Any CPU
		{55D54012-6FC8-4D62-993C-1C07551B5D26}.Debug|x86.Build.0 = Debug|Any CPU
		{55D54012-6FC8-4D62-993C-1C07551B5D26}.Release|Any CPU.ActiveCfg = Release|Any CPU
		{55D54012-6FC8-4D62-993C-1C07551B5D26}.Release|Any CPU.Build.0 = Release|Any CPU
		{55D54012-6FC8-4D62-993C-1C07551B5D26}.Release|x64.ActiveCfg = Release|Any CPU
		{55D54012-6FC8-4D62-993C-1C07551B5D26}.Release|x64.Build.0 = Release|Any CPU
		{55D54012-6FC8-4D62-993C-1C07551B5D26}.Release|x86.ActiveCfg = Release|Any CPU
		{55D54012-6FC8-4D62-993C-1C07551B5D26}.Release|x86.Build.0 = Release|Any CPU
	EndGlobalSection
	GlobalSection(SolutionProperties) = preSolution
		HideSolutionNode = FALSE
	EndGlobalSection
EndGlobal
```

### sampleapp-react/README.md
````md
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
````

### sampleapp-react/eslint.config.js
```js
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
])
```

### sampleapp-react/package.json
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@emotion/react": "^11.14.0",
    "@emotion/styled": "^11.14.1",
    "@mui/material": "^7.3.9",
    "@tanstack/react-query": "^5.95.2",
    "axios": "^1.14.0",
    "lucide-react": "^1.7.0",
    "react-hook-form": "^7.72.0",
    "react-router-dom": "^7.13.2"
  },
  "devDependencies": {
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.1",
    "vite": "^8.0.3"
  }
}
```

### sampleapp-react/tsconfig.app.json
```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "ES2023",
    "useDefineForClassFields": true,
    "lib": ["ES2023", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "types": ["vite/client"],
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true
  },
  "include": ["src"]
}
```

### sampleapp-react/tsconfig.json
```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
```

### sampleapp-react/tsconfig.node.json
```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "ES2023",
    "lib": ["ES2023"],
    "module": "ESNext",
    "types": ["node"],
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true
  },
  "include": ["vite.config.ts"]
}
```

### sampleapp-react/vite.config.ts
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
```

### sampleapp-react/index.html
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>sampleapp-react</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### sampleapp-react/public/favicon.svg
```svg
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="46" fill="none" viewBox="0 0 48 46"><path fill="#863bff" d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z" style="fill:#863bff;fill:color(display-p3 .5252 .23 1);fill-opacity:1"/><mask id="a" width="48" height="46" x="0" y="0" maskUnits="userSpaceOnUse" style="mask-type:alpha"><path fill="#000" d="M25.842 44.938c-.664.844-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.183c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.498 0-3.579-1.842-3.579H1.133c-.92 0-1.456-1.04-.92-1.787L9.91.473c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.578 1.842 3.578h11.377c.943 0 1.473 1.088.89 1.832L25.843 44.94z" style="fill:#000;fill-opacity:1"/></mask><g mask="url(#a)"><g filter="url(#b)"><ellipse cx="5.508" cy="14.704" fill="#ede6ff" rx="5.508" ry="14.704" style="fill:#ede6ff;fill:color(display-p3 .9275 .9033 1);fill-opacity:1" transform="matrix(.00324 1 1 -.00324 -4.47 31.516)"/></g><g filter="url(#c)"><ellipse cx="10.399" cy="29.851" fill="#ede6ff" rx="10.399" ry="29.851" style="fill:#ede6ff;fill:color(display-p3 .9275 .9033 1);fill-opacity:1" transform="matrix(.00324 1 1 -.00324 -39.328 7.883)"/></g><g filter="url(#d)"><ellipse cx="5.508" cy="30.487" fill="#7e14ff" rx="5.508" ry="30.487" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(89.814 -25.913 -14.639)scale(1 -1)"/></g><g filter="url(#e)"><ellipse cx="5.508" cy="30.599" fill="#7e14ff" rx="5.508" ry="30.599" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(89.814 -32.644 -3.334)scale(1 -1)"/></g><g filter="url(#f)"><ellipse cx="5.508" cy="30.599" fill="#7e14ff" rx="5.508" ry="30.599" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="matrix(.00324 1 1 -.00324 -34.34 30.47)"/></g><g filter="url(#g)"><ellipse cx="14.072" cy="22.078" fill="#ede6ff" rx="14.072" ry="22.078" style="fill:#ede6ff;fill:color(display-p3 .9275 .9033 1);fill-opacity:1" transform="rotate(93.35 24.506 48.493)scale(-1 1)"/></g><g filter="url(#h)"><ellipse cx="3.47" cy="21.501" fill="#7e14ff" rx="3.47" ry="21.501" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(89.009 28.708 47.59)scale(-1 1)"/></g><g filter="url(#i)"><ellipse cx="3.47" cy="21.501" fill="#7e14ff" rx="3.47" ry="21.501" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(89.009 28.708 47.59)scale(-1 1)"/></g><g filter="url(#j)"><ellipse cx=".387" cy="8.972" fill="#7e14ff" rx="4.407" ry="29.108" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(39.51 .387 8.972)"/></g><g filter="url(#k)"><ellipse cx="47.523" cy="-6.092" fill="#7e14ff" rx="4.407" ry="29.108" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(37.892 47.523 -6.092)"/></g><g filter="url(#l)"><ellipse cx="41.412" cy="6.333" fill="#47bfff" rx="5.971" ry="9.665" style="fill:#47bfff;fill:color(display-p3 .2799 .748 1);fill-opacity:1" transform="rotate(37.892 41.412 6.333)"/></g><g filter="url(#m)"><ellipse cx="-1.879" cy="38.332" fill="#7e14ff" rx="4.407" ry="29.108" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(37.892 -1.88 38.332)"/></g><g filter="url(#n)"><ellipse cx="-1.879" cy="38.332" fill="#7e14ff" rx="4.407" ry="29.108" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(37.892 -1.88 38.332)"/></g><g filter="url(#o)"><ellipse cx="35.651" cy="29.907" fill="#7e14ff" rx="4.407" ry="29.108" style="fill:#7e14ff;fill:color(display-p3 .4922 .0767 1);fill-opacity:1" transform="rotate(37.892 35.651 29.907)"/></g><g filter="url(#p)"><ellipse cx="38.418" cy="32.4" fill="#47bfff" rx="5.971" ry="15.297" style="fill:#47bfff;fill:color(display-p3 .2799 .748 1);fill-opacity:1" transform="rotate(37.892 38.418 32.4)"/></g></g><defs><filter id="b" width="60.045" height="41.654" x="-19.77" y="16.149" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="7.659"/></filter><filter id="c" width="90.34" height="51.437" x="-54.613" y="-7.533" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="7.659"/></filter><filter id="d" width="79.355" height="29.4" x="-49.64" y="2.03" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="e" width="79.579" height="29.4" x="-45.045" y="20.029" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="f" width="79.579" height="29.4" x="-43.513" y="21.178" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="g" width="74.749" height="58.852" x="15.756" y="-17.901" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="7.659"/></filter><filter id="h" width="61.377" height="25.362" x="23.548" y="2.284" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="i" width="61.377" height="25.362" x="23.548" y="2.284" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="j" width="56.045" height="63.649" x="-27.636" y="-22.853" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="k" width="54.814" height="64.646" x="20.116" y="-38.415" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="l" width="33.541" height="35.313" x="24.641" y="-11.323" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="m" width="54.814" height="64.646" x="-29.286" y="6.009" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="n" width="54.814" height="64.646" x="-29.286" y="6.009" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="o" width="54.814" height="64.646" x="8.244" y="-2.416" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter><filter id="p" width="39.409" height="43.623" x="18.713" y="10.588" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17158" stdDeviation="4.596"/></filter></defs></svg>
```

### sampleapp-react/public/icons.svg
```svg
<svg xmlns="http://www.w3.org/2000/svg">
  <symbol id="bluesky-icon" viewBox="0 0 16 17">
    <g clip-path="url(#bluesky-clip)"><path fill="#08060d" d="M7.75 7.735c-.693-1.348-2.58-3.86-4.334-5.097-1.68-1.187-2.32-.981-2.74-.79C.188 2.065.1 2.812.1 3.251s.241 3.602.398 4.13c.52 1.744 2.367 2.333 4.07 2.145-2.495.37-4.71 1.278-1.805 4.512 3.196 3.309 4.38-.71 4.987-2.746.608 2.036 1.307 5.91 4.93 2.746 2.72-2.746.747-4.143-1.747-4.512 1.702.189 3.55-.4 4.07-2.145.156-.528.397-3.691.397-4.13s-.088-1.186-.575-1.406c-.42-.19-1.06-.395-2.741.79-1.755 1.24-3.64 3.752-4.334 5.099"/></g>
    <defs><clipPath id="bluesky-clip"><path fill="#fff" d="M.1.85h15.3v15.3H.1z"/></clipPath></defs>
  </symbol>
  <symbol id="discord-icon" viewBox="0 0 20 19">
    <path fill="#08060d" d="M16.224 3.768a14.5 14.5 0 0 0-3.67-1.153c-.158.286-.343.67-.47.976a13.5 13.5 0 0 0-4.067 0c-.128-.306-.317-.69-.476-.976A14.4 14.4 0 0 0 3.868 3.77C1.546 7.28.916 10.703 1.231 14.077a14.7 14.7 0 0 0 4.5 2.306q.545-.748.965-1.587a9.5 9.5 0 0 1-1.518-.74q.191-.14.372-.293c2.927 1.369 6.107 1.369 8.999 0q.183.152.372.294-.723.437-1.52.74.418.838.963 1.588a14.6 14.6 0 0 0 4.504-2.308c.37-3.911-.63-7.302-2.644-10.309m-9.13 8.234c-.878 0-1.599-.82-1.599-1.82 0-.998.705-1.82 1.6-1.82.894 0 1.614.82 1.599 1.82.001 1-.705 1.82-1.6 1.82m5.91 0c-.878 0-1.599-.82-1.599-1.82 0-.998.705-1.82 1.6-1.82.893 0 1.614.82 1.599 1.82 0 1-.706 1.82-1.6 1.82"/>
  </symbol>
  <symbol id="documentation-icon" viewBox="0 0 21 20">
    <path fill="none" stroke="#aa3bff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35" d="m15.5 13.333 1.533 1.322c.645.555.967.833.967 1.178s-.322.623-.967 1.179L15.5 18.333m-3.333-5-1.534 1.322c-.644.555-.966.833-.966 1.178s.322.623.966 1.179l1.534 1.321"/>
    <path fill="none" stroke="#aa3bff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35" d="M17.167 10.836v-4.32c0-1.41 0-2.117-.224-2.68-.359-.906-1.118-1.621-2.08-1.96-.599-.21-1.349-.21-2.848-.21-2.623 0-3.935 0-4.983.369-1.684.591-3.013 1.842-3.641 3.428C3 6.449 3 7.684 3 10.154v2.122c0 2.558 0 3.838.706 4.726q.306.383.713.671c.76.536 1.79.64 3.581.66"/>
    <path fill="none" stroke="#aa3bff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35" d="M3 10a2.78 2.78 0 0 1 2.778-2.778c.555 0 1.209.097 1.748-.047.48-.129.854-.503.982-.982.145-.54.048-1.194.048-1.749a2.78 2.78 0 0 1 2.777-2.777"/>
  </symbol>
  <symbol id="github-icon" viewBox="0 0 19 19">
    <path fill="#08060d" fill-rule="evenodd" d="M9.356 1.85C5.05 1.85 1.57 5.356 1.57 9.694a7.84 7.84 0 0 0 5.324 7.44c.387.079.528-.168.528-.376 0-.182-.013-.805-.013-1.454-2.165.467-2.616-.935-2.616-.935-.349-.91-.864-1.143-.864-1.143-.71-.48.051-.48.051-.48.787.051 1.2.805 1.2.805.695 1.194 1.817.857 2.268.649.064-.507.27-.857.49-1.052-1.728-.182-3.545-.857-3.545-3.87 0-.857.31-1.558.8-2.104-.078-.195-.349-1 .077-2.078 0 0 .657-.208 2.14.805a7.5 7.5 0 0 1 1.946-.26c.657 0 1.328.092 1.946.26 1.483-1.013 2.14-.805 2.14-.805.426 1.078.155 1.883.078 2.078.502.546.799 1.247.799 2.104 0 3.013-1.818 3.675-3.558 3.87.284.247.528.714.528 1.454 0 1.052-.012 1.896-.012 2.156 0 .208.142.455.528.377a7.84 7.84 0 0 0 5.324-7.441c.013-4.338-3.48-7.844-7.773-7.844" clip-rule="evenodd"/>
  </symbol>
  <symbol id="social-icon" viewBox="0 0 20 20">
    <path fill="none" stroke="#aa3bff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35" d="M12.5 6.667a4.167 4.167 0 1 0-8.334 0 4.167 4.167 0 0 0 8.334 0"/>
    <path fill="none" stroke="#aa3bff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.35" d="M2.5 16.667a5.833 5.833 0 0 1 8.75-5.053m3.837.474.513 1.035c.07.144.257.282.414.309l.93.155c.596.1.736.536.307.965l-.723.73a.64.64 0 0 0-.152.531l.207.903c.164.715-.213.991-.84.618l-.872-.52a.63.63 0 0 0-.577 0l-.872.52c-.624.373-1.003.094-.84-.618l.207-.903a.64.64 0 0 0-.152-.532l-.723-.729c-.426-.43-.289-.864.306-.964l.93-.156a.64.64 0 0 0 .412-.31l.513-1.034c.28-.562.735-.562 1.012 0"/>
  </symbol>
  <symbol id="x-icon" viewBox="0 0 19 19">
    <path fill="#08060d" fill-rule="evenodd" d="M1.893 1.98c.052.072 1.245 1.769 2.653 3.77l2.892 4.114c.183.261.333.48.333.486s-.068.089-.152.183l-.522.593-.765.867-3.597 4.087c-.375.426-.734.834-.798.905a1 1 0 0 0-.118.148c0 .01.236.017.664.017h.663l.729-.83c.4-.457.796-.906.879-.999a692 692 0 0 0 1.794-2.038c.034-.037.301-.34.594-.675l.551-.624.345-.392a7 7 0 0 1 .34-.374c.006 0 .93 1.306 2.052 2.903l2.084 2.965.045.063h2.275c1.87 0 2.273-.003 2.266-.021-.008-.02-1.098-1.572-3.894-5.547-2.013-2.862-2.28-3.246-2.273-3.266.008-.019.282-.332 2.085-2.38l2-2.274 1.567-1.782c.022-.028-.016-.03-.65-.03h-.674l-.3.342a871 871 0 0 1-1.782 2.025c-.067.075-.405.458-.75.852a100 100 0 0 1-.803.91c-.148.172-.299.344-.99 1.127-.304.343-.32.358-.345.327-.015-.019-.904-1.282-1.976-2.808L6.365 1.85H1.8zm1.782.91 8.078 11.294c.772 1.08 1.413 1.973 1.425 1.984.016.017.241.02 1.05.017l1.03-.004-2.694-3.766L7.796 5.75 5.722 2.852l-1.039-.004-1.039-.004z" clip-rule="evenodd"/>
  </symbol>
</svg>
```

### sampleapp-react/src/App.css
```css
.counter {
  font-size: 16px;
  padding: 5px 10px;
  border-radius: 5px;
  color: var(--accent);
  background: var(--accent-bg);
  border: 2px solid transparent;
  transition: border-color 0.3s;
  margin-bottom: 24px;

  &:hover {
    border-color: var(--accent-border);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
}

.hero {
  position: relative;

  .base,
  .framework,
  .vite {
    inset-inline: 0;
    margin: 0 auto;
  }

  .base {
    width: 170px;
    position: relative;
    z-index: 0;
  }

  .framework,
  .vite {
    position: absolute;
  }

  .framework {
    z-index: 1;
    top: 34px;
    height: 28px;
    transform: perspective(2000px) rotateZ(300deg) rotateX(44deg) rotateY(39deg)
      scale(1.4);
  }

  .vite {
    z-index: 0;
    top: 107px;
    height: 26px;
    width: auto;
    transform: perspective(2000px) rotateZ(300deg) rotateX(40deg) rotateY(39deg)
      scale(0.8);
  }
}

#center {
  display: flex;
  flex-direction: column;
  gap: 25px;
  place-content: center;
  place-items: center;
  flex-grow: 1;

  @media (max-width: 1024px) {
    padding: 32px 20px 24px;
    gap: 18px;
  }
}

#next-steps {
  display: flex;
  border-top: 1px solid var(--border);
  text-align: left;

  & > div {
    flex: 1 1 0;
    padding: 32px;
    @media (max-width: 1024px) {
      padding: 24px 20px;
    }
  }

  .icon {
    margin-bottom: 16px;
    width: 22px;
    height: 22px;
  }

  @media (max-width: 1024px) {
    flex-direction: column;
    text-align: center;
  }
}

#docs {
  border-right: 1px solid var(--border);

  @media (max-width: 1024px) {
    border-right: none;
    border-bottom: 1px solid var(--border);
  }
}

#next-steps ul {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 8px;
  margin: 32px 0 0;

  .logo {
    height: 18px;
  }

  a {
    color: var(--text-h);
    font-size: 16px;
    border-radius: 6px;
    background: var(--social-bg);
    display: flex;
    padding: 6px 12px;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    transition: box-shadow 0.3s;

    &:hover {
      box-shadow: var(--shadow);
    }
    .button-icon {
      height: 18px;
      width: 18px;
    }
  }

  @media (max-width: 1024px) {
    margin-top: 20px;
    flex-wrap: wrap;
    justify-content: center;

    li {
      flex: 1 1 calc(50% - 8px);
    }

    a {
      width: 100%;
      justify-content: center;
      box-sizing: border-box;
    }
  }
}

#spacer {
  height: 88px;
  border-top: 1px solid var(--border);
  @media (max-width: 1024px) {
    height: 48px;
  }
}

.ticks {
  position: relative;
  width: 100%;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: -4.5px;
    border: 5px solid transparent;
  }

  &::before {
    left: 0;
    border-left-color: var(--border);
  }
  &::after {
    right: 0;
    border-right-color: var(--border);
  }
}
```

### sampleapp-react/src/App.tsx
```tsx
import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider } from './contexts/AuthContext';
import { LoadingProvider } from './contexts/LoadingContext';
import { GlobalLoader } from './components/GlobalLoader';
import { AuthGuard } from './components/guards/AuthGuard';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { UsersPage } from './pages/UsersPage';
import { ProfilePage } from './pages/ProfilePage';
import { EditProfilePage } from './pages/EditProfilePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { LoadingDemoPage } from './pages/LoadingDemoPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ServerErrorPage } from './pages/ServerErrorPage';
import { setLoadingCallback } from './api/client';
import { useLoading } from './contexts/LoadingContext';
import { TableDemoPage } from './pages/TableDemoPage';

const theme = createTheme({
  palette: {
    primary: { main: '#3f51b5' },
  },
});

const LoadingBridge = () => {
  const { setLoading } = useLoading();
  useEffect(() => {
    setLoadingCallback(setLoading);
  }, [setLoading]);
  return null;
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LoadingProvider>
        <AuthProvider>
          <BrowserRouter>
            <LoadingBridge />
            <GlobalLoader message="Загрузка..." />
            <Header />
            <Routes>
              {/* Публичные маршруты */}
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/table-demo" element={<TableDemoPage />} />
              <Route path="/loading-demo" element={<LoadingDemoPage />} />
              
              {/* Защищенные маршруты */}
              <Route path="/users" element={
                <AuthGuard>
                  <UsersPage />
                </AuthGuard>
              } />
              
              <Route path="/profile/:id" element={
                <AuthGuard>
                  <ProfilePage />
                </AuthGuard>
              } />
              
              <Route path="/profile/:id/edit" element={
                <AuthGuard>
                  <EditProfilePage />
                </AuthGuard>
              } />
              
              {/* Маршруты ошибок */}
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="/500" element={<ServerErrorPage />} />
              <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </LoadingProvider>
    </ThemeProvider>
  );
}

export default App;
```

### sampleapp-react/src/index.css
```css
:root {
  --text: #6b6375;
  --text-h: #08060d;
  --bg: #fff;
  --border: #e5e4e7;
  --code-bg: #f4f3ec;
  --accent: #aa3bff;
  --accent-bg: rgba(170, 59, 255, 0.1);
  --accent-border: rgba(170, 59, 255, 0.5);
  --social-bg: rgba(244, 243, 236, 0.5);
  --shadow:
    rgba(0, 0, 0, 0.1) 0 10px 15px -3px, rgba(0, 0, 0, 0.05) 0 4px 6px -2px;

  --sans: system-ui, 'Segoe UI', Roboto, sans-serif;
  --heading: system-ui, 'Segoe UI', Roboto, sans-serif;
  --mono: ui-monospace, Consolas, monospace;

  font: 18px/145% var(--sans);
  letter-spacing: 0.18px;
  color-scheme: light dark;
  color: var(--text);
  background: var(--bg);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  @media (max-width: 1024px) {
    font-size: 16px;
  }
}

@media (prefers-color-scheme: dark) {
  :root {
    --text: #9ca3af;
    --text-h: #f3f4f6;
    --bg: #16171d;
    --border: #2e303a;
    --code-bg: #1f2028;
    --accent: #c084fc;
    --accent-bg: rgba(192, 132, 252, 0.15);
    --accent-border: rgba(192, 132, 252, 0.5);
    --social-bg: rgba(47, 48, 58, 0.5);
    --shadow:
      rgba(0, 0, 0, 0.4) 0 10px 15px -3px, rgba(0, 0, 0, 0.25) 0 4px 6px -2px;
  }

  #social .button-icon {
    filter: invert(1) brightness(2);
  }
}

#root {
  width: 1126px;
  max-width: 100%;
  margin: 0 auto;
  text-align: center;
  border-inline: 1px solid var(--border);
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}

body {
  margin: 0;
}

h1,
h2 {
  font-family: var(--heading);
  font-weight: 500;
  color: var(--text-h);
}

h1 {
  font-size: 56px;
  letter-spacing: -1.68px;
  margin: 32px 0;
  @media (max-width: 1024px) {
    font-size: 36px;
    margin: 20px 0;
  }
}
h2 {
  font-size: 24px;
  line-height: 118%;
  letter-spacing: -0.24px;
  margin: 0 0 8px;
  @media (max-width: 1024px) {
    font-size: 20px;
  }
}
p {
  margin: 0;
}

code,
.counter {
  font-family: var(--mono);
  display: inline-flex;
  border-radius: 4px;
  color: var(--text-h);
}

code {
  font-size: 15px;
  line-height: 135%;
  padding: 4px 8px;
  background: var(--code-bg);
}
```

### sampleapp-react/src/main.tsx
```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// import '@fontsource/roboto/300.css';
// import '@fontsource/roboto/400.css';
// import '@fontsource/roboto/500.css';
// import '@fontsource/roboto/700.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### sampleapp-react/src/types.ts
```ts
export type User = {
  id: number;
  name: string;
  login: string;
  password: string;
  token: string; // JWT токен
};

export type LoginData = {
  login: string;
  password: string;
};

export type RegisterData = {
  login: string;
  password: string;
  name?: string;
};

export type AuthResponse = {
  token: string;
  user: User;
};
```

### sampleapp-react/src/api/auth.ts
```ts
import { apiClient } from './client';
import type { User } from '../types';
import { setUser } from '../contexts/AuthContext';

export const login = async (login: string, password: string): Promise<User> => {
  const response = await apiClient.post('/Users/Login', { login, password });
  return response.data;
};

export const register = async (data: { login: string; password: string; name?: string }) => {
  const response = await apiClient.post('/Users', data);
  
  // Если регистрация успешна, сразу логиним пользователя
  if (response.data && response.data.token) {
    localStorage.setItem('user', JSON.stringify(response.data));
    setUser(response.data); // Обновляем контекст авторизации
  }
  
  return response.data;
};
```

### sampleapp-react/src/api/client.ts
```ts
import axios from 'axios';

const API_URL = 'http://localhost:5197/api';

let activeRequests = 0;
let loadingCallback: ((loading: boolean) => void) | null = null;

export const setLoadingCallback = (callback: (loading: boolean) => void) => {
  loadingCallback = callback;
};

const updateLoadingState = () => {
  if (loadingCallback) {
    loadingCallback(activeRequests > 0);
  }
};

// Функция для получения токена из localStorage
const getToken = () => {
  const userStr = localStorage.getItem('user');
  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      return user.token;
    } catch {
      return null;
    }
  }
  return null;
};

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// JWT интерцептор - добавляет токен к каждому запросу
apiClient.interceptors.request.use((config) => {
  const token = getToken();
  
  // Не добавляем токен для запросов авторизации
  const isAuthRequest = config.url?.includes('/Users/Login') || config.url?.includes('/Users/Register');
  
  if (token && !isAuthRequest) {
    config.headers.Authorization = `Bearer ${token}`;
    console.log('JWT токен добавлен к запросу');
  }

  activeRequests++;
  updateLoadingState();
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    activeRequests--;
    updateLoadingState();
    return response;
  },
  (error) => {
    activeRequests--;
    updateLoadingState();

    // Если получили 401 - токен истек или недействителен
    if (error.response?.status === 401) {
      console.log('Получена ошибка 401 Unauthorized');
      // Можно автоматически выйти
      localStorage.removeItem('user');
      window.dispatchEvent(new Event('storage')); // Уведомляем другие вкладки
    }

    return Promise.reject(error);
  }
);
```

### sampleapp-react/src/api/users.ts
```ts
import { apiClient } from './client';
import { type User } from '../types';

export const getUsers = async (): Promise<User[]> => {
  const response = await apiClient.get<User[]>('/Users');
  return response.data;
};

export const getUserById = async (id: number): Promise<User> => {
  const response = await apiClient.get<User>(`/Users/${id}`);
  return response.data;
};

export const createUser = async (user: Partial<User>) => {
  const response = await apiClient.post('/Users', user);
  return response.data;
};

export const updateUser = async (id: number, user: Partial<User>) => {
  const response = await apiClient.put(`/Users/${id}`, user);
  return response.data;
};

export const deleteUser = async (id: number) => {
  const response = await apiClient.delete(`/Users/${id}`);
  return response.data;
};
```

### sampleapp-react/src/api/validation.ts
```ts
import axios from 'axios';

const API_URL = 'http://localhost:5197/api';

export const checkLoginUnique = async (login: string) => {
  try {
    const response = await axios.get(`${API_URL}/Users/check-login?login=${login}`);
    return response.data.isUnique;
  } catch (error) {
    console.error('Error checking login uniqueness:', error);
    return false;
  }
};
```

### sampleapp-react/src/assets/hero.png
```png
[BINARY FILE: 43.87 KB]
```

### sampleapp-react/src/assets/react.svg
```svg
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="iconify iconify--logos" width="35.93" height="32" preserveAspectRatio="xMidYMid meet" viewBox="0 0 256 228"><path fill="#00D8FF" d="M210.483 73.824a171.49 171.49 0 0 0-8.24-2.597c.465-1.9.893-3.777 1.273-5.621c6.238-30.281 2.16-54.676-11.769-62.708c-13.355-7.7-35.196.329-57.254 19.526a171.23 171.23 0 0 0-6.375 5.848a155.866 155.866 0 0 0-4.241-3.917C100.759 3.829 77.587-4.822 63.673 3.233C50.33 10.957 46.379 33.89 51.995 62.588a170.974 170.974 0 0 0 1.892 8.48c-3.28.932-6.445 1.924-9.474 2.98C17.309 83.498 0 98.307 0 113.668c0 15.865 18.582 31.778 46.812 41.427a145.52 145.52 0 0 0 6.921 2.165a167.467 167.467 0 0 0-2.01 9.138c-5.354 28.2-1.173 50.591 12.134 58.266c13.744 7.926 36.812-.22 59.273-19.855a145.567 145.567 0 0 0 5.342-4.923a168.064 168.064 0 0 0 6.92 6.314c21.758 18.722 43.246 26.282 56.54 18.586c13.731-7.949 18.194-32.003 12.4-61.268a145.016 145.016 0 0 0-1.535-6.842c1.62-.48 3.21-.974 4.76-1.488c29.348-9.723 48.443-25.443 48.443-41.52c0-15.417-17.868-30.326-45.517-39.844Zm-6.365 70.984c-1.4.463-2.836.91-4.3 1.345c-3.24-10.257-7.612-21.163-12.963-32.432c5.106-11 9.31-21.767 12.459-31.957c2.619.758 5.16 1.557 7.61 2.4c23.69 8.156 38.14 20.213 38.14 29.504c0 9.896-15.606 22.743-40.946 31.14Zm-10.514 20.834c2.562 12.94 2.927 24.64 1.23 33.787c-1.524 8.219-4.59 13.698-8.382 15.893c-8.067 4.67-25.32-1.4-43.927-17.412a156.726 156.726 0 0 1-6.437-5.87c7.214-7.889 14.423-17.06 21.459-27.246c12.376-1.098 24.068-2.894 34.671-5.345a134.17 134.17 0 0 1 1.386 6.193ZM87.276 214.515c-7.882 2.783-14.16 2.863-17.955.675c-8.075-4.657-11.432-22.636-6.853-46.752a156.923 156.923 0 0 1 1.869-8.499c10.486 2.32 22.093 3.988 34.498 4.994c7.084 9.967 14.501 19.128 21.976 27.15a134.668 134.668 0 0 1-4.877 4.492c-9.933 8.682-19.886 14.842-28.658 17.94ZM50.35 144.747c-12.483-4.267-22.792-9.812-29.858-15.863c-6.35-5.437-9.555-10.836-9.555-15.216c0-9.322 13.897-21.212 37.076-29.293c2.813-.98 5.757-1.905 8.812-2.773c3.204 10.42 7.406 21.315 12.477 32.332c-5.137 11.18-9.399 22.249-12.634 32.792a134.718 134.718 0 0 1-6.318-1.979Zm12.378-84.26c-4.811-24.587-1.616-43.134 6.425-47.789c8.564-4.958 27.502 2.111 47.463 19.835a144.318 144.318 0 0 1 3.841 3.545c-7.438 7.987-14.787 17.08-21.808 26.988c-12.04 1.116-23.565 2.908-34.161 5.309a160.342 160.342 0 0 1-1.76-7.887Zm110.427 27.268a347.8 347.8 0 0 0-7.785-12.803c8.168 1.033 15.994 2.404 23.343 4.08c-2.206 7.072-4.956 14.465-8.193 22.045a381.151 381.151 0 0 0-7.365-13.322Zm-45.032-43.861c5.044 5.465 10.096 11.566 15.065 18.186a322.04 322.04 0 0 0-30.257-.006c4.974-6.559 10.069-12.652 15.192-18.18ZM82.802 87.83a323.167 323.167 0 0 0-7.227 13.238c-3.184-7.553-5.909-14.98-8.134-22.152c7.304-1.634 15.093-2.97 23.209-3.984a321.524 321.524 0 0 0-7.848 12.897Zm8.081 65.352c-8.385-.936-16.291-2.203-23.593-3.793c2.26-7.3 5.045-14.885 8.298-22.6a321.187 321.187 0 0 0 7.257 13.246c2.594 4.48 5.28 8.868 8.038 13.147Zm37.542 31.03c-5.184-5.592-10.354-11.779-15.403-18.433c4.902.192 9.899.29 14.978.29c5.218 0 10.376-.117 15.453-.343c-4.985 6.774-10.018 12.97-15.028 18.486Zm52.198-57.817c3.422 7.8 6.306 15.345 8.596 22.52c-7.422 1.694-15.436 3.058-23.88 4.071a382.417 382.417 0 0 0 7.859-13.026a347.403 347.403 0 0 0 7.425-13.565Zm-16.898 8.101a358.557 358.557 0 0 1-12.281 19.815a329.4 329.4 0 0 1-23.444.823c-7.967 0-15.716-.248-23.178-.732a310.202 310.202 0 0 1-12.513-19.846h.001a307.41 307.41 0 0 1-10.923-20.627a310.278 310.278 0 0 1 10.89-20.637l-.001.001a307.318 307.318 0 0 1 12.413-19.761c7.613-.576 15.42-.876 23.31-.876H128c7.926 0 15.743.303 23.354.883a329.357 329.357 0 0 1 12.335 19.695a358.489 358.489 0 0 1 11.036 20.54a329.472 329.472 0 0 1-11 20.722Zm22.56-122.124c8.572 4.944 11.906 24.881 6.52 51.026c-.344 1.668-.73 3.367-1.15 5.09c-10.622-2.452-22.155-4.275-34.23-5.408c-7.034-10.017-14.323-19.124-21.64-27.008a160.789 160.789 0 0 1 5.888-5.4c18.9-16.447 36.564-22.941 44.612-18.3ZM128 90.808c12.625 0 22.86 10.235 22.86 22.86s-10.235 22.86-22.86 22.86s-22.86-10.235-22.86-22.86s10.235-22.86 22.86-22.86Z"></path></svg>
```

### sampleapp-react/src/assets/vite.svg
```svg
<svg xmlns="http://www.w3.org/2000/svg" width="77" height="47" fill="none" aria-labelledby="vite-logo-title" viewBox="0 0 77 47"><title id="vite-logo-title">Vite</title><style>.parenthesis{fill:#000}@media (prefers-color-scheme:dark){.parenthesis{fill:#fff}}</style><path fill="#9135ff" d="M40.151 45.71c-.663.844-2.02.374-2.02-.699V34.708a2.26 2.26 0 0 0-2.262-2.262H24.493c-.92 0-1.457-1.04-.92-1.788l7.479-10.471c1.07-1.498 0-3.578-1.842-3.578H15.443c-.92 0-1.456-1.04-.92-1.788l9.696-13.576c.213-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.472c-1.07 1.497 0 3.578 1.842 3.578h11.376c.944 0 1.474 1.087.89 1.83L40.153 45.712z"/><mask id="a" width="48" height="47" x="14" y="0" maskUnits="userSpaceOnUse" style="mask-type:alpha"><path fill="#000" d="M40.047 45.71c-.663.843-2.02.374-2.02-.699V34.708a2.26 2.26 0 0 0-2.262-2.262H24.389c-.92 0-1.457-1.04-.92-1.788l7.479-10.472c1.07-1.497 0-3.578-1.842-3.578H15.34c-.92 0-1.456-1.04-.92-1.788l9.696-13.575c.213-.297.556-.474.92-.474H53.93c.92 0 1.456 1.04.92 1.788L47.37 13.03c-1.07 1.498 0 3.578 1.842 3.578h11.376c.944 0 1.474 1.088.89 1.831L40.049 45.712z"/></mask><g mask="url(#a)"><g filter="url(#b)"><ellipse cx="5.508" cy="14.704" fill="#eee6ff" rx="5.508" ry="14.704" transform="rotate(269.814 20.96 11.29)scale(-1 1)"/></g><g filter="url(#c)"><ellipse cx="10.399" cy="29.851" fill="#eee6ff" rx="10.399" ry="29.851" transform="rotate(89.814 -16.902 -8.275)scale(1 -1)"/></g><g filter="url(#d)"><ellipse cx="5.508" cy="30.487" fill="#8900ff" rx="5.508" ry="30.487" transform="rotate(89.814 -19.197 -7.127)scale(1 -1)"/></g><g filter="url(#e)"><ellipse cx="5.508" cy="30.599" fill="#8900ff" rx="5.508" ry="30.599" transform="rotate(89.814 -25.928 4.177)scale(1 -1)"/></g><g filter="url(#f)"><ellipse cx="5.508" cy="30.599" fill="#8900ff" rx="5.508" ry="30.599" transform="rotate(89.814 -25.738 5.52)scale(1 -1)"/></g><g filter="url(#g)"><ellipse cx="14.072" cy="22.078" fill="#eee6ff" rx="14.072" ry="22.078" transform="rotate(93.35 31.245 55.578)scale(-1 1)"/></g><g filter="url(#h)"><ellipse cx="3.47" cy="21.501" fill="#8900ff" rx="3.47" ry="21.501" transform="rotate(89.009 35.419 55.202)scale(-1 1)"/></g><g filter="url(#i)"><ellipse cx="3.47" cy="21.501" fill="#8900ff" rx="3.47" ry="21.501" transform="rotate(89.009 35.419 55.202)scale(-1 1)"/></g><g filter="url(#j)"><ellipse cx="14.592" cy="9.743" fill="#8900ff" rx="4.407" ry="29.108" transform="rotate(39.51 14.592 9.743)"/></g><g filter="url(#k)"><ellipse cx="61.728" cy="-5.321" fill="#8900ff" rx="4.407" ry="29.108" transform="rotate(37.892 61.728 -5.32)"/></g><g filter="url(#l)"><ellipse cx="55.618" cy="7.104" fill="#00c2ff" rx="5.971" ry="9.665" transform="rotate(37.892 55.618 7.104)"/></g><g filter="url(#m)"><ellipse cx="12.326" cy="39.103" fill="#8900ff" rx="4.407" ry="29.108" transform="rotate(37.892 12.326 39.103)"/></g><g filter="url(#n)"><ellipse cx="12.326" cy="39.103" fill="#8900ff" rx="4.407" ry="29.108" transform="rotate(37.892 12.326 39.103)"/></g><g filter="url(#o)"><ellipse cx="49.857" cy="30.678" fill="#8900ff" rx="4.407" ry="29.108" transform="rotate(37.892 49.857 30.678)"/></g><g filter="url(#p)"><ellipse cx="52.623" cy="33.171" fill="#00c2ff" rx="5.971" ry="15.297" transform="rotate(37.892 52.623 33.17)"/></g></g><path d="M6.919 0c-9.198 13.166-9.252 33.575 0 46.789h6.215c-9.25-13.214-9.196-33.623 0-46.789zm62.424 0h-6.215c9.198 13.166 9.252 33.575 0 46.789h6.215c9.25-13.214 9.196-33.623 0-46.789" class="parenthesis"/><defs><filter id="b" width="60.045" height="41.654" x="-5.564" y="16.92" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="7.659"/></filter><filter id="c" width="90.34" height="51.437" x="-40.407" y="-6.762" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="7.659"/></filter><filter id="d" width="79.355" height="29.4" x="-35.435" y="2.801" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="e" width="79.579" height="29.4" x="-30.84" y="20.8" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="f" width="79.579" height="29.4" x="-29.307" y="21.949" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="g" width="74.749" height="58.852" x="29.961" y="-17.13" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="7.659"/></filter><filter id="h" width="61.377" height="25.362" x="37.754" y="3.055" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="i" width="61.377" height="25.362" x="37.754" y="3.055" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="j" width="56.045" height="63.649" x="-13.43" y="-22.082" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="k" width="54.814" height="64.646" x="34.321" y="-37.644" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="l" width="33.541" height="35.313" x="38.847" y="-10.552" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="m" width="54.814" height="64.646" x="-15.081" y="6.78" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="n" width="54.814" height="64.646" x="-15.081" y="6.78" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="o" width="54.814" height="64.646" x="22.45" y="-1.645" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="p" width="39.409" height="43.623" x="32.919" y="11.36" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter></defs></svg>
```

### sampleapp-react/src/components/ButtonLoader.tsx
```tsx
import { Box, CircularProgress } from '@mui/material';

type ButtonLoaderProps = {
  size?: number;
  color?: string;
};

export const ButtonLoader = ({ size = 20, color = '#fff' }: ButtonLoaderProps) => (
  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <CircularProgress size={size} sx={{ color }} />
  </Box>
);
```

### sampleapp-react/src/components/ErrorMessage.tsx
```tsx
import { Alert, AlertTitle, Button } from '@mui/material';
import { RefreshCw } from 'lucide-react';

type Props = {
  message: string;
  onRetry?: () => void;
};

export const ErrorMessage = ({ message, onRetry }: Props) => (
  <Alert
    severity="error"
    action={
      onRetry && (
        <Button color="inherit" size="small" onClick={onRetry} startIcon={<RefreshCw size={18} />}>
          Повторить
        </Button>
      )
    }
  >
    <AlertTitle>Ошибка</AlertTitle>
    {message}
  </Alert>
);
```

### sampleapp-react/src/components/FormDebug.tsx
```tsx
import { Paper, Typography, Box, Chip } from '@mui/material';

type FormDebugProps = {
  values: any;
  errors: any;
  touched: any;
  isValid: boolean;
  isDirty: boolean;
};

export const FormDebug = ({ values, errors, touched, isValid, isDirty }: FormDebugProps) => {
  if (import.meta.env.PROD) return null;

  return (
    <Paper variant="outlined" sx={{ p: 2, mt: 3, bgcolor: '#f5f5f5' }}>
      <Typography variant="subtitle2" gutterBottom>
        Отладка формы
      </Typography>

      <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
        <Chip 
          label={`Статус: ${isValid ? '✅ Валидна' : '❌ Невалидна'}`} 
          size="small"
          color={isValid ? 'success' : 'error'}
        />
        <Chip 
          label={`Изменена: ${isDirty ? '✅ Да' : '❌ Нет'}`} 
          size="small"
        />
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
        <Box>
          <Typography variant="caption" display="block" color="text.secondary" gutterBottom>
            Значения:
          </Typography>
          <pre style={{ fontSize: 12, margin: 0 }}>
            {JSON.stringify(values, null, 2)}
          </pre>
        </Box>

        <Box>
          <Typography variant="caption" display="block" color="text.secondary" gutterBottom>
            Ошибки:
          </Typography>
          <pre style={{ fontSize: 12, margin: 0, color: '#d32f2f' }}>
            {JSON.stringify(errors, null, 2)}
          </pre>
        </Box>

        <Box>
          <Typography variant="caption" display="block" color="text.secondary" gutterBottom>
            Touched:
          </Typography>
          <pre style={{ fontSize: 12, margin: 0 }}>
            {JSON.stringify(touched, null, 2)}
          </pre>
        </Box>
      </Box>
    </Paper>
  );
};
```

### sampleapp-react/src/components/FormInput.tsx
```tsx
import React, { useState } from 'react';
import { TextField, InputAdornment, IconButton } from '@mui/material';
import { Eye, EyeOff } from 'lucide-react';

type FormInputProps = {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
  touched?: boolean;
  required?: boolean;
  disabled?: boolean;
};

export const FormInput = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  touched,
  required,
  disabled,
}: FormInputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';

  const fieldType = isPassword ? (showPassword ? 'text' : 'password') : type;

  const endAdornment = isPassword ? (
    <InputAdornment position="end">
      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
      </IconButton>
    </InputAdornment>
  ) : null;

  return (
    <TextField
      fullWidth
      label={label}
      name={name}
      type={fieldType}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      error={touched && !!error}
      helperText={touched && error}
      required={required}
      disabled={disabled}
      InputProps={endAdornment ? { endAdornment } : undefined}
    />
  );
};
```

### sampleapp-react/src/components/GlobalLoader.tsx
```tsx
import { Backdrop, CircularProgress, Typography } from '@mui/material';
import { useLoading } from '../contexts/LoadingContext';

type GlobalLoaderProps = {
  message?: string;
};

export const GlobalLoader = ({ message = 'Загрузка...' }: GlobalLoaderProps) => {
  const { isLoading } = useLoading();

  return (
    <Backdrop
      sx={{
        color: '#fff',
        zIndex: (theme) => theme.zIndex.drawer + 1,
        flexDirection: 'column',
        gap: 2,
      }}
      open={isLoading}
    >
      <CircularProgress color="inherit" size={50} />
      {message && <Typography variant="h6">{message}</Typography>}
    </Backdrop>
  );
};
```

### sampleapp-react/src/components/Header.tsx
```tsx
import React, { useState } from 'react';
import { 
  AppBar, Toolbar, Typography, Button, 
  Menu, MenuItem, Avatar, Box, Divider,
  IconButton, Tooltip
} from '@mui/material';
import { 
  Home, Users, LogIn, LogOut, 
  User as UserIcon, Settings, Edit,
  Shield
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const Header = () => {
  const navigate = useNavigate();
  const { user, logout, token } = useAuth();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleClose();
    navigate('/');
  };

  const handleProfile = () => {
    handleClose();
    if (user) {
      navigate(`/profile/${user.id}`);
    }
  };

  const handleEditProfile = () => {
    handleClose();
    if (user) {
      navigate(`/profile/${user.id}/edit`);
    }
  };

  const handleSettings = () => {
    handleClose();
    navigate('/settings');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography 
          variant="h6" 
          component="div" 
          sx={{ flexGrow: 1, cursor: 'pointer' }}
          onClick={() => navigate('/')}
        >
          SampleApp
        </Typography>

        <Button 
          color="inherit" 
          onClick={() => navigate('/')} 
          startIcon={<Home size={20} />}
          sx={{ mr: 1 }}
        >
          Главная
        </Button>

        {user && (
          <Button 
            color="inherit" 
            onClick={() => navigate('/users')} 
            startIcon={<Users size={20} />}
            sx={{ mr: 1 }}
          >
            Пользователи
          </Button>
        )}

        {user ? (
          <>
            {token && (
              <Tooltip title="JWT токен активен">
                <Shield size={20} color="#4caf50" style={{ marginRight: 8 }} />
              </Tooltip>
            )}
            
            <Tooltip title="Профиль">
              <IconButton
                onClick={handleMenu}
                size="small"
                sx={{ ml: 1 }}
                aria-controls={Boolean(anchorEl) ? 'account-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={Boolean(anchorEl) ? 'true' : undefined}
              >
                <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}>
                  {user.login.charAt(0).toUpperCase()}
                </Avatar>
              </IconButton>
            </Tooltip>

            <Menu
              anchorEl={anchorEl}
              id="account-menu"
              open={Boolean(anchorEl)}
              onClose={handleClose}
              onClick={handleClose}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              PaperProps={{
                sx: {
                  mt: 1.5,
                  minWidth: 200,
                  '& .MuiMenuItem-root': {
                    px: 2,
                    py: 1,
                  },
                },
              }}
            >
              <Box sx={{ px: 2, py: 1 }}>
                <Typography variant="subtitle2" noWrap>
                  {user.name || user.login}
                </Typography>
                <Typography variant="body2" color="text.secondary" noWrap>
                  @{user.login}
                </Typography>
              </Box>
              
              <Divider />
              
              <MenuItem onClick={handleProfile}>
                <UserIcon size={16} style={{ marginRight: 12 }} />
                Профиль
              </MenuItem>
              
              <MenuItem onClick={handleEditProfile}>
                <Edit size={16} style={{ marginRight: 12 }} />
                Редактировать
              </MenuItem>
              
              <MenuItem onClick={handleSettings}>
                <Settings size={16} style={{ marginRight: 12 }} />
                Настройки
              </MenuItem>
              
              <Divider />
              
              <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                <LogOut size={16} style={{ marginRight: 12 }} />
                Выйти
              </MenuItem>
            </Menu>
          </>
        ) : (
          <Button 
            color="inherit" 
            onClick={() => navigate('/login')} 
            startIcon={<LogIn size={20} />}
          >
            Вход
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};
```

### sampleapp-react/src/components/LoadingSpinner.tsx
```tsx
import { Box, CircularProgress, Typography } from '@mui/material';

export const LoadingSpinner = () => (
  <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="200px" gap={2}>
    <CircularProgress />
    <Typography color="text.secondary">Загрузка...</Typography>
  </Box>
);
```

### sampleapp-react/src/components/LoginForm.tsx
```tsx
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Box, Button, Alert } from '@mui/material';
import { LogIn } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { FormInput } from './FormInput';

type FormData = {
  login: string;
  password: string;
};

export const LoginForm = ({ onSuccess }: { onSuccess?: () => void }) => {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors, touchedFields, isValid } } = useForm<FormData>({
    mode: 'onChange',
  });

  const validateLogin = (value: string) => {
    if (!value) return 'Логин обязателен';
    return undefined;
  };

  const validatePassword = (value: string) => {
    if (!value) return 'Пароль обязателен';
    if (value.length < 3) return 'Минимум 3 символа';
    return undefined;
  };

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);
      setError('');
      await login(data.login, data.password);
      onSuccess?.();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка входа');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {error && <Alert severity="error">{error}</Alert>}

        <FormInput
          label="Логин"
          name="login"
          value={watch('login')}
          onChange={register('login', { validate: validateLogin }).onChange}
          onBlur={register('login').onBlur}
          error={errors.login?.message}
          touched={touchedFields.login}
          required
          disabled={loading}
        />

        <FormInput
          label="Пароль"
          name="password"
          type="password"
          value={watch('password')}
          onChange={register('password', { validate: validatePassword }).onChange}
          onBlur={register('password').onBlur}
          error={errors.password?.message}
          touched={touchedFields.password}
          required
          disabled={loading}
        />

        <Button
          type="submit"
          variant="contained"
          startIcon={loading ? <ButtonLoader /> : <LogIn size={20} />}
          disabled={!isValid || loading}
          fullWidth
        >
          {loading ? 'Вход...' : 'Войти'}
        </Button>
      </Box>
    </form>
  );
};

// Нужно добавить watch из react-hook-form
import { useWatch } from 'react-hook-form';
import { ButtonLoader } from './ButtonLoader';

const watch = (name: string) => {
  return useWatch({ name });
};
```

### sampleapp-react/src/components/PaginationControls.tsx
```tsx
import React from 'react';
import { TablePagination, Box } from '@mui/material';

type PaginationControlsProps = {
  count: number;
  page: number;
  rowsPerPage: number;
  rowsPerPageOptions: number[];
  onPageChange: (event: unknown, newPage: number) => void;
  onRowsPerPageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  labelRowsPerPage?: string;
};

export const PaginationControls = ({
  count,
  page,
  rowsPerPage,
  rowsPerPageOptions,
  onPageChange,
  onRowsPerPageChange,
  labelRowsPerPage = 'Строк на странице:',
}: PaginationControlsProps) => {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
      <TablePagination
        rowsPerPageOptions={rowsPerPageOptions}
        component="div"
        count={count}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={onPageChange}
        onRowsPerPageChange={onRowsPerPageChange}
        labelRowsPerPage={labelRowsPerPage}
        labelDisplayedRows={({ from, to, count }) =>
          `${from}-${to} из ${count}`
        }
        showFirstButton
        showLastButton
      />
    </Box>
  );
};
```

### sampleapp-react/src/components/PasswordStrength.tsx
```tsx
import { Box, LinearProgress, Typography } from '@mui/material';

type PasswordStrengthProps = {
  password: string;
};

export const PasswordStrength = ({ password }: PasswordStrengthProps) => {
  const getStrength = () => {
    if (!password) return 0;
    if (password.length < 4) return 25;
    if (password.length < 6) return 50;
    if (password.length < 8) return 75;
    return 100;
  };

  const getColor = () => {
    if (!password) return 'primary';
    if (password.length < 4) return 'error';
    if (password.length < 6) return 'warning';
    return 'success';
  };

  const getLabel = () => {
    if (!password) return '';
    if (password.length < 4) return 'Слабый';
    if (password.length < 6) return 'Средний';
    if (password.length < 8) return 'Хороший';
    return 'Отличный';
  };

  const strength = getStrength();
  const color = getColor();
  const label = getLabel();

  if (!password) return null;

  return (
    <Box sx={{ mt: 1 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="caption" color="text.secondary">
          Сложность пароля:
        </Typography>
        <Typography variant="caption" color={`${color}.main`}>
          {label}
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={strength}
        color={color}
        sx={{ mt: 0.5, height: 4, borderRadius: 2 }}
      />
    </Box>
  );
};
```

### sampleapp-react/src/components/ProtectedRoute.tsx
```tsx
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { CircularProgress, Box } from '@mui/material';

type ProtectedRouteProps = {
  children: React.ReactNode;
};

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!user) {
    // Сохраняем текущий URL для редиректа после входа
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
};
```

### sampleapp-react/src/components/RegisterForm.tsx
```tsx
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Box, Button, Alert } from '@mui/material';
import { UserPlus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { FormInput } from './FormInput';
import { PasswordStrength } from './PasswordStrength';
import { FormDebug } from './FormDebug';
import { validateLogin, validatePassword, validateName } from '../utils/validators';

type FormData = {
  login: string;
  password: string;
  name: string;
};

export const RegisterForm = ({ onSuccess }: { onSuccess?: () => void }) => {
  const { register: registerUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [showDebug, setShowDebug] = useState(import.meta.env.DEV);
  
  const { register, handleSubmit, watch, formState, setError, clearErrors } = useForm<FormData>({
    mode: 'onChange',
    defaultValues: {
      login: '',
      password: '',
      name: '',
    },
  });

  const { errors, touchedFields, isValid, isDirty } = formState;
  const loginValue = watch('login');
  const passwordValue = watch('password');

  // Очищаем ошибку для логина при изменении
  useEffect(() => {
    if (loginValue !== 'admin') {
      clearErrors('login');
    }
  }, [loginValue, clearErrors]);

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);
      setServerError('');
      await registerUser(data);
      onSuccess?.();
    } catch (err: any) {
      const errors = err.response?.data?.errors;
      if (errors) {
        if (errors.Login) {
          setError('login', { type: 'manual', message: errors.Login[0] });
        }
        if (errors.Password) {
          setError('password', { type: 'manual', message: errors.Password[0] });
        }
        setServerError('Проверьте правильность заполнения полей');
      } else {
        setServerError(err.response?.data?.message || 'Ошибка регистрации');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {serverError && <Alert severity="error">{serverError}</Alert>}

        {/* Имя */}
        <FormInput
          label="Имя"
          name="name"
          value={watch('name')}
          onChange={register('name', { validate: validateName }).onChange}
          onBlur={register('name').onBlur}
          error={errors.name?.message}
          touched={touchedFields.name}
          disabled={loading}
        />

        {/* Логин */}
        <FormInput
          label="Логин"
          name="login"
          value={loginValue}
          onChange={register('login', { validate: validateLogin }).onChange}
          onBlur={register('login').onBlur}
          error={errors.login?.message}
          touched={touchedFields.login}
          required
          disabled={loading}
        />

        {/* Предупреждение для admin */}
        {loginValue === 'admin' && touchedFields.login && !errors.login && (
          <Alert severity="warning" sx={{ mt: -1 }}>
            Недопустимый логин пользователя!
          </Alert>
        )}

        {/* Пароль */}
        <FormInput
          label="Пароль"
          name="password"
          type="password"
          value={passwordValue}
          onChange={register('password', { validate: validatePassword }).onChange}
          onBlur={register('password').onBlur}
          error={errors.password?.message}
          touched={touchedFields.password}
          required
          disabled={loading}
        />

        {/* Индикатор сложности пароля */}
        <PasswordStrength password={passwordValue} />

        {/* Индикатор несохраненных изменений */}
        {isDirty && (
          <Alert severity="info" sx={{ mt: 1 }}>
            ✏️ У вас есть несохраненные изменения
          </Alert>
        )}

        <Button
          type="submit"
          variant="contained"
          startIcon={<UserPlus size={20} />}
          disabled={!isValid || loading}
          sx={{ mt: 1 }}
        >
          {loading ? 'Регистрация...' : 'Зарегистрироваться'}
        </Button>

        {/* Кнопка отладки (только для разработки) */}
        {import.meta.env.DEV && (
          <Button variant="text" size="small" onClick={() => setShowDebug(!showDebug)}>
            {showDebug ? 'Скрыть отладку' : 'Показать отладку'}
          </Button>
        )}

        {/* Отладочная информация */}
        {showDebug && (
          <FormDebug
            values={watch()}
            errors={errors}
            touched={touchedFields}
            isValid={isValid}
            isDirty={isDirty}
          />
        )}
      </Box>
    </form>
  );
};
```

### sampleapp-react/src/components/SearchBar.tsx
```tsx
import { TextField, InputAdornment, IconButton } from '@mui/material';
import { Search, X } from 'lucide-react';

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
};

export const SearchBar = ({
  value,
  onChange,
  placeholder = 'Поиск...',
  disabled = false,
}: SearchBarProps) => {
  return (
    <TextField
      fullWidth
      variant="outlined"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <Search size={20} color="#999" />
          </InputAdornment>
        ),
        endAdornment: value && (
          <InputAdornment position="end">
            <IconButton onClick={() => onChange('')} size="small" edge="end">
              <X size={18} />
            </IconButton>
          </InputAdornment>
        ),
      }}
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: 2,
        },
      }}
    />
  );
};
```

### sampleapp-react/src/components/SortableTableHeader.tsx
```tsx
import { TableCell, TableSortLabel, Box } from '@mui/material';
import { type SortDirection } from '../hooks/useSort';

type SortableTableHeaderProps<T> = {
  field: keyof T;
  label: string;
  currentSort: keyof T | null;
  direction: SortDirection;
  onSort: (field: keyof T) => void;
  width?: string | number;
};

export const SortableTableHeader = <T extends Record<string, any>>({
  field,
  label,
  currentSort,
  direction,
  onSort,
  width,
}: SortableTableHeaderProps<T>) => {
  return (
    <TableCell width={width}>
      <TableSortLabel
        active={currentSort === field}
        direction={currentSort === field ? direction : 'asc'}
        onClick={() => onSort(field)}
      >
        {label}
      </TableSortLabel>
    </TableCell>
  );
};
```

### sampleapp-react/src/components/UsersTable.tsx
```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  IconButton,
  Tooltip,
  Avatar,
  Box,
  Chip,
} from '@mui/material';
import { Eye, Edit2, User as UserIcon, ChevronUp, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { type User } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { SortableTableHeader } from './SortableTableHeader';
import { type SortConfig } from '../hooks/useSort';

type UsersTableProps = {
  users: User[];
  sortConfig: SortConfig<User>;
  onSort: (field: keyof User) => void;
};

export const UsersTable = ({ users, sortConfig, onSort }: UsersTableProps) => {
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();

  if (users.length === 0) {
    return (
      <Typography color="text.secondary" align="center" py={4}>
        Нет пользователей
      </Typography>
    );
  }

  return (
    <TableContainer component={Paper} variant="outlined">
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Пользователь</TableCell>
            <SortableTableHeader<User>
              field="id"
              label="ID"
              currentSort={sortConfig.key}
              direction={sortConfig.direction}
              onSort={onSort}
              width={80}
            />
            <SortableTableHeader<User>
              field="login"
              label="Логин"
              currentSort={sortConfig.key}
              direction={sortConfig.direction}
              onSort={onSort}
            />
            <TableCell align="center" width={120}>Действия</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id} hover>
              <TableCell>
                <Box display="flex" alignItems="center" gap={2}>
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: currentUser?.id === user.id ? 'primary.main' : 'secondary.main',
                    }}
                  >
                    {user.login.charAt(0).toUpperCase()}
                  </Avatar>
                  <Box>
                    <Typography variant="body1">
                      {user.name || user.login}
                    </Typography>
                    {user.name && (
                      <Typography variant="caption" color="text.secondary">
                        @{user.login}
                      </Typography>
                    )}
                  </Box>
                  {currentUser?.id === user.id && (
                    <Chip
                      label="Это вы"
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  )}
                </Box>
              </TableCell>
              <TableCell>{user.id}</TableCell>
              <TableCell>{user.login}</TableCell>
              <TableCell align="center">
                <Tooltip title="Просмотреть профиль">
                  <IconButton
                    size="small"
                    onClick={() => navigate(`/profile/${user.id}`)}
                    sx={{ mr: 1 }}
                  >
                    <Eye size={18} />
                  </IconButton>
                </Tooltip>
                {currentUser?.id === user.id && (
                  <Tooltip title="Редактировать">
                    <IconButton
                      size="small"
                      onClick={() => navigate(`/profile/${user.id}/edit`)}
                    >
                      <Edit2 size={18} />
                    </IconButton>
                  </Tooltip>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
```

### sampleapp-react/src/components/guards/AuthGuard.tsx
```tsx
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { CircularProgress, Box, Alert } from '@mui/material';

type AuthGuardProps = {
  children: React.ReactNode;
  redirectTo?: string;
};

export const AuthGuard = ({ children, redirectTo = '/login' }: AuthGuardProps) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!user) {
    // Сохраняем текущий URL для редиректа после входа
    return <Navigate to={redirectTo} state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
};
```

### sampleapp-react/src/components/guards/ConfirmDialog.tsx
```tsx
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';
import { AlertTriangle } from 'lucide-react';

type ConfirmDialogProps = {
  open: boolean;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  severity?: 'error' | 'warning' | 'info';
};

export const ConfirmDialog = ({
  open,
  title = 'Подтверждение',
  message,
  confirmText = 'Подтвердить',
  cancelText = 'Отмена',
  onConfirm,
  onCancel,
  severity = 'warning',
}: ConfirmDialogProps) => {
  const getColor = () => {
    switch (severity) {
      case 'error': return 'error';
      case 'warning': return 'warning';
      case 'info': return 'info';
      default: return 'primary';
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onCancel}
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-description"
    >
      <DialogTitle id="confirm-dialog-title" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <AlertTriangle color={severity === 'error' ? '#f44336' : '#ff9800'} size={24} />
        {title}
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="confirm-dialog-description">
          {message}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel} color="inherit">
          {cancelText}
        </Button>
        <Button onClick={onConfirm} color={getColor()} variant="contained" autoFocus>
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
```

### sampleapp-react/src/components/guards/PreventUnsavedChanges.tsx
```tsx
import React, { useState, useEffect } from 'react';
import { usePreventUnsavedChanges } from '../../hooks/usePreventUnsavedChanges';
import { ConfirmDialog } from './ConfirmDialog';

type PreventUnsavedChangesProps = {
  isDirty: boolean;
  message?: string;
  children: React.ReactNode;
  onConfirm?: () => void;
};

export const PreventUnsavedChanges = ({
  isDirty,
  message = 'У вас есть несохраненные изменения. Вы действительно хотите покинуть страницу?',
  children,
  onConfirm,
}: PreventUnsavedChangesProps) => {
  const [showDialog, setShowDialog] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);

  const { checkBeforeNavigate } = usePreventUnsavedChanges({
    isDirty,
    message,
    onConfirm: () => {
      if (pendingNavigation) {
        window.location.href = pendingNavigation;
      }
      onConfirm?.();
    },
  });

  // Перехватываем навигацию через history API
  useEffect(() => {
    if (!isDirty) return;

    const handlePopState = (e: PopStateEvent) => {
      e.preventDefault();
      setShowDialog(true);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [isDirty]);

  const handleConfirm = () => {
    setShowDialog(false);
    if (pendingNavigation) {
      window.location.href = pendingNavigation;
    }
  };

  return (
    <>
      {children}
      <ConfirmDialog
        open={showDialog}
        title="Несохраненные изменения"
        message={message}
        confirmText="Покинуть страницу"
        cancelText="Остаться"
        onConfirm={handleConfirm}
        onCancel={() => setShowDialog(false)}
        severity="warning"
      />
    </>
  );
};
```

### sampleapp-react/src/contexts/AuthContext.tsx
```tsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import type { User } from '../types';
import { login as loginApi, register as registerApi } from '../api/auth';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (login: string, password: string) => Promise<void>;
  register: (data: { login: string; password: string; name?: string }) => Promise<void>;
  logout: () => void;
  token: string | null;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Загружаем пользователя из localStorage при старте
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        console.log('Пользователь загружен из localStorage');
      } catch (error) {
        console.error('Ошибка парсинга пользователя', error);
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  // Следим за изменениями в localStorage (для нескольких вкладок)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'user') {
        if (e.newValue) {
          setUser(JSON.parse(e.newValue));
        } else {
          setUser(null);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const login = async (login: string, password: string) => {
    const user = await loginApi(login, password);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
  };

  const register = async (data: { login: string; password: string; name?: string }) => {
    await registerApi(data);
    // После регистрации не логиним автоматически
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      register, 
      logout,
      token: user?.token || null 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const setUser = (newUser: User | null) => {
  if (!globalThis.React) return; 
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
```

### sampleapp-react/src/contexts/LoadingContext.tsx
```tsx
import { createContext, useState, useContext, type ReactNode } from 'react';

type LoadingContextType = {
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
  withLoading: <T>(promise: Promise<T>) => Promise<T>;
};

const LoadingContext = createContext<LoadingContextType | undefined>(undefined);

export const LoadingProvider = ({ children }: { children: ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false);

  const setLoading = (loading: boolean) => {
    setIsLoading(loading);
  };

  const withLoading = async <T,>(promise: Promise<T>): Promise<T> => {
    try {
      setIsLoading(true);
      return await promise;
    } finally {
      // Добавляем небольшую задержку для плавности
      setTimeout(() => {
        setIsLoading(false);
      }, 300);
    }
  };

  return (
    <LoadingContext.Provider value={{ isLoading, setLoading, withLoading }}>
      {children}
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within LoadingProvider');
  }
  return context;
};
```

### sampleapp-react/src/hooks/useDebounce.ts
```ts
import { useState, useEffect } from 'react';

export const useDebounce = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};
```

### sampleapp-react/src/hooks/usePagination.ts
```ts
import { useState, useMemo } from 'react';

type UsePaginationProps = {
  initialPage?: number;
  initialRowsPerPage?: number;
  rowsPerPageOptions?: number[];
};

export const usePagination = <T>(
  data: T[],
  {
    initialPage = 0,
    initialRowsPerPage = 5,
    rowsPerPageOptions = [5, 10, 25, 50],
  }: UsePaginationProps = {}
) => {
  const [page, setPage] = useState(initialPage);
  const [rowsPerPage, setRowsPerPage] = useState(initialRowsPerPage);

  const paginatedData = useMemo(() => {
    const start = page * rowsPerPage;
    const end = start + rowsPerPage;
    return data.slice(start, end);
  }, [data, page, rowsPerPage]);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const resetPagination = () => {
    setPage(0);
  };

  return {
    paginatedData,
    page,
    rowsPerPage,
    rowsPerPageOptions,
    handleChangePage,
    handleChangeRowsPerPage,
    resetPagination,
    totalCount: data.length,
    totalPages: Math.ceil(data.length / rowsPerPage),
    from: page * rowsPerPage + 1,
    to: Math.min((page + 1) * rowsPerPage, data.length),
  };
};
```

### sampleapp-react/src/hooks/usePreventUnsavedChanges.ts
```ts
import { useEffect, useCallback, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

type UsePreventUnsavedChangesProps = {
  isDirty: boolean;
  message?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
};

export const usePreventUnsavedChanges = ({
  isDirty,
  message = 'У вас есть несохраненные изменения. Вы действительно хотите покинуть страницу?',
  onConfirm,
  onCancel,
}: UsePreventUnsavedChangesProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const unblockRef = useRef<() => void | null>(null);

  // Блокируем навигацию внутри приложения
  useEffect(() => {
    if (!isDirty) return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = message;
      return message;
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [isDirty, message]);

  // Функция для проверки перед навигацией
  const checkBeforeNavigate = useCallback(
    (to: string) => {
      if (!isDirty) return true;

      const confirmLeave = window.confirm(message);
      if (confirmLeave) {
        onConfirm?.();
        return true;
      } else {
        onCancel?.();
        return false;
      }
    },
    [isDirty, message, onConfirm, onCancel]
  );

  // Перехватываем клики по ссылкам
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a');
      
      if (link && isDirty && link.href && link.href.startsWith(window.location.origin)) {
        e.preventDefault();
        const path = link.href.replace(window.location.origin, '');
        
        if (checkBeforeNavigate(path)) {
          navigate(path);
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [isDirty, navigate, checkBeforeNavigate]);

  return {
    checkBeforeNavigate,
  };
};
```

### sampleapp-react/src/hooks/useSearch.ts
```ts
import { useState, useMemo, useCallback } from 'react';

type UseSearchProps<T> = {
  data: T[];
  searchFields: (keyof T)[];
  initialSearch?: string;
};

export const useSearch = <T extends Record<string, any>>({
  data,
  searchFields,
  initialSearch = '',
}: UseSearchProps<T>) => {
  const [searchText, setSearchText] = useState(initialSearch);

  const filteredData = useMemo(() => {
    if (!searchText.trim()) return data;

    const searchLower = searchText.toLowerCase();
    return data.filter((item) =>
      searchFields.some((field) => {
        const value = item[field]?.toString().toLowerCase() || '';
        return value.includes(searchLower);
      })
    );
  }, [data, searchText, searchFields]);

  const handleSearch = useCallback((text: string) => {
    setSearchText(text);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchText('');
  }, []);

  return {
    searchText,
    filteredData,
    handleSearch,
    clearSearch,
    setSearchText,
  };
};
```

### sampleapp-react/src/hooks/useSort.ts
```ts
import { useState, useMemo } from 'react';

export type SortDirection = 'asc' | 'desc';

export type SortConfig<T> = {
  key: keyof T | null;
  direction: SortDirection;
};

export const useSort = <T extends Record<string, any>>(
  data: T[],
  initialConfig?: SortConfig<T>
) => {
  const [sortConfig, setSortConfig] = useState<SortConfig<T>>(
    initialConfig || { key: null, direction: 'asc' }
  );

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return data;

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key!]?.toString() || '';
      const bValue = b[sortConfig.key!]?.toString() || '';

      if (sortConfig.direction === 'asc') {
        return aValue.localeCompare(bValue);
      } else {
        return bValue.localeCompare(aValue);
      }
    });
  }, [data, sortConfig]);

  const requestSort = (key: keyof T) => {
    let direction: SortDirection = 'asc';
    
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    
    setSortConfig({ key, direction });
  };

  return {
    sortedData,
    sortConfig,
    requestSort,
  };
};
```

### sampleapp-react/src/hooks/useUsers.ts
```ts
import { useState, useEffect } from 'react';
import { getUsers } from '../api/users';
import { type User } from '../types';
import { useLoading } from '../contexts/LoadingContext';
import { useSort } from './useSort';
import { useSearch } from './useSearch';
import { usePagination } from './usePagination';

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { withLoading } = useLoading();

  // Сортировка
  const { sortedData, sortConfig, requestSort } = useSort<User>(users, {
    key: 'id',
    direction: 'asc',
  });

  // Поиск
  const {
    searchText,
    filteredData: searchedUsers,
    handleSearch,
    clearSearch,
  } = useSearch({
    data: sortedData,
    searchFields: ['login', 'name', 'id'],
  });

  // Пагинация
  const {
    paginatedData,
    page,
    rowsPerPage,
    rowsPerPageOptions,
    handleChangePage,
    handleChangeRowsPerPage,
    resetPagination,
    totalCount,
    from,
    to,
  } = usePagination(searchedUsers, { initialRowsPerPage: 5 });

  // Сброс пагинации при поиске
  useEffect(() => {
    resetPagination();
  }, [searchText, resetPagination]);

  const loadUsers = async () => {
    try {
      setError(null);
      const data = await withLoading(getUsers());
      setUsers(data);
    } catch (err) {
      setError('Не удалось загрузить пользователей');
      console.error(err);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return {
    // Данные
    users: paginatedData,
    allUsers: users,
    filteredCount: searchedUsers.length,
    totalCount: users.length,
    error,
    refetch: loadUsers,
    
    // Сортировка
    sortConfig,
    requestSort,
    
    // Поиск
    searchText,
    handleSearch,
    clearSearch,
    
    // Пагинация
    page,
    rowsPerPage,
    rowsPerPageOptions,
    handleChangePage,
    handleChangeRowsPerPage,
    from,
    to,
  };
};
```

### sampleapp-react/src/pages/EditProfilePage.tsx
```tsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Avatar,
  TextField,
  Button,
  CircularProgress,
  Alert,
  Divider,
  IconButton,
} from '@mui/material';
import { ArrowLeft, Save, User as UserIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getUserById, updateUser } from '../api/users';
import { type User } from '../types';
import { usePreventUnsavedChanges } from '../hooks/usePreventUnsavedChanges';

export const EditProfilePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    login: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isOwnProfile = currentUser?.id === Number(id);
  const isDirty = 
    formData.name !== (user?.name || '') || 
    formData.login !== user?.login;

  usePreventUnsavedChanges({
    isDirty: isDirty && !saving,
    message: 'У вас есть несохраненные изменения. Вы действительно хотите покинуть страницу?',
  });

  useEffect(() => {
    // Проверяем, что пользователь редактирует свой профиль
    if (!isOwnProfile) {
      navigate('/users', { replace: true });
      return;
    }

    const loadUser = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await getUserById(parseInt(id));
        setUser(data);
        setFormData({
          name: data.name || '',
          login: data.login,
        });
      } catch (err) {
        setError('Не удалось загрузить данные профиля');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [id, isOwnProfile, navigate]);

  const handleChange = (field: keyof typeof formData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.login.trim()) {
      alert('Логин не может быть пустым');
      return;
    }

    try {
      setSaving(true);
      setError(null);

      await updateUser(Number(id), {
        name: formData.name,
        login: formData.login,
      });

      // Обновляем данные в контексте если нужно
      if (currentUser) {
        const updatedUser = { ...currentUser, name: formData.name, login: formData.login };
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }

      navigate(`/profile/${id}`);
    } catch (err: any) {
      const errors = err.response?.data?.errors;
      if (errors) {
        const messages = Object.values(errors).flat().join('. ');
        setError(messages);
      } else {
        setError(err.response?.data?.message || 'Ошибка при обновлении профиля');
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="sm" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error && !user) {
    return (
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
        <Button startIcon={<ArrowLeft size={18} />} onClick={() => navigate(-1)} sx={{ mt: 2 }}>
          Назад
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Button startIcon={<ArrowLeft size={18} />} onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        Назад
      </Button>

      <Paper sx={{ p: 4 }}>
        <Box display="flex" alignItems="center" gap={2} mb={3}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
            <UserIcon size={32} />
          </Avatar>
          <Box>
            <Typography variant="h5">Редактирование профиля</Typography>
            <Typography variant="body2" color="text.secondary">
              ID: {user?.id}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <Box display="flex" flexDirection="column" gap={3}>
            <TextField
              fullWidth
              label="Имя"
              value={formData.name}
              onChange={handleChange('name')}
              disabled={saving}
            />

            <TextField
              fullWidth
              label="Логин"
              value={formData.login}
              onChange={handleChange('login')}
              disabled={saving}
              required
            />

            {isDirty && (
              <Alert severity="info">
                ✏️ У вас есть несохраненные изменения
              </Alert>
            )}

            <Button
              type="submit"
              variant="contained"
              startIcon={<Save size={18} />}
              disabled={!isDirty || saving}
              size="large"
            >
              {saving ? 'Сохранение...' : 'Сохранить изменения'}
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};
```

### sampleapp-react/src/pages/GuardDemoPage.tsx
```tsx
import { useState } from 'react';
import { Container, Paper, Typography, Box, Button, TextField, Alert } from '@mui/material';
import { Shield, AlertTriangle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { usePreventUnsavedChanges } from '../hooks/usePreventUnsavedChanges';

export const GuardsDemoPage = () => {
  const [text, setText] = useState('');
  const navigate = useNavigate();
  const isDirty = text.length > 0;

  usePreventUnsavedChanges({
    isDirty,
    message: 'У вас есть несохраненный текст. Вы действительно хотите уйти?',
  });

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Box display="flex" alignItems="center" gap={2} mb={3}>
          <Shield size={32} color="#3f51b5" />
          <Typography variant="h4">Демо защитников</Typography>
        </Box>

        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="body2">
            Введите текст и попробуйте уйти со страницы - появится предупреждение.
          </Typography>
        </Alert>

        <TextField
          fullWidth
          label="Введите что-нибудь"
          value={text}
          onChange={(e) => setText(e.target.value)}
          multiline
          rows={4}
          sx={{ mb: 3 }}
        />

        <Box display="flex" gap={2}>
          <Button
            variant="contained"
            component={Link}
            to="/"
          >
            На главную (с защитой)
          </Button>
          
          <Button
            variant="outlined"
            onClick={() => navigate('/users')}
          >
            К пользователям (с защитой)
          </Button>
        </Box>

        {isDirty && (
          <Alert severity="warning" sx={{ mt: 2 }}>
            <AlertTriangle size={16} /> Есть несохраненные изменения!
          </Alert>
        )}
      </Paper>
    </Container>
  );
};
```

### sampleapp-react/src/pages/HomePage.tsx
```tsx
import { Container, Typography, Box, Paper, Avatar, Button } from '@mui/material';
import { Home, Users, Sparkles, LogIn, UserPlus, Loader2, Table2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';


export const HomePage = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        {user ? (
          <>
            <Typography variant="h2" gutterBottom>
              Добро пожаловать, {user.login}!
            </Typography>
            <Typography variant="h5" color="text.secondary" paragraph>
              ID: {user.id} • {user.name || 'Без имени'}
            </Typography>
          </>
        ) : (
          <Typography variant="h2" gutterBottom>
            Добро пожаловать!
          </Typography>
        )}

        {!user && (
          <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button variant="contained" startIcon={<LogIn size={20} />} onClick={() => navigate('/login')}>
              Войти
            </Button>
            <Button variant="outlined" startIcon={<UserPlus size={20} />} onClick={() => navigate('/register')}>
              Регистрация
            </Button>

            <Button variant="outlined" startIcon={<Loader2 size={20} />} onClick={() => navigate('/loading-demo')} sx={{ mt: 2 }}>
                Демо лоадера
            </Button>

            <Button
              variant="outlined"
              startIcon={<Table2 size={20} />}
              onClick={() => navigate('/table-demo')}
            >
              Демо таблицы
            </Button>
          </Box>
        )}

        {user && token && (
          <Box mt={3} p={2} bgcolor="#f5f5f5" borderRadius={1}>
            <Typography variant="caption" display="block" color="text.secondary">
              JWT токен активен
            </Typography>
          </Box>
        )}
      </Paper>
    </Container>
  );
};
```

### sampleapp-react/src/pages/LoadingDemoPage.tsx
```tsx
import { useState } from 'react';
import { Container, Typography, Box, Paper, Button, Stack, Alert, LinearProgress } from '@mui/material';
import { Loader2, Zap, Layers, Info } from 'lucide-react';
import { useLoading } from '../contexts/LoadingContext';
import { getUsers, getUserById, createUser } from '../api/users';
import { ButtonLoader } from '../components/ButtonLoader';

export const LoadingDemoPage = () => {
  const { withLoading, isLoading } = useLoading();
  const [result, setResult] = useState<string>('');
  const [localLoading, setLocalLoading] = useState(false);

  const simulateRequest = async () => {
    setLocalLoading(true);
    setResult('');
    try {
      await withLoading(getUsers());
      setResult('✅ Данные успешно загружены');
    } catch (error) {
      setResult('❌ Ошибка загрузки');
    } finally {
      setLocalLoading(false);
    }
  };

  const simulateMultipleRequests = async () => {
    setLocalLoading(true);
    setResult('');
    try {
      await withLoading(Promise.all([
        getUsers(),
        getUserById(1),
        createUser({ login: 'test', password: '123' })
      ]));
      setResult('✅ Все запросы выполнены');
    } catch (error) {
      setResult('❌ Ошибка при выполнении запросов');
    } finally {
      setLocalLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Box display="flex" alignItems="center" gap={2} mb={3}>
          <Loader2 size={32} color="#3f51b5" />
          <Typography variant="h4">Демонстрация лоадера</Typography>
        </Box>

        <Alert severity="info" sx={{ mb: 4 }}>
          <Typography variant="body2">
            Глобальный лоадер появляется при любом HTTP запросе и блокирует интерфейс.
            Счетчик запросов отслеживает множественные запросы.
          </Typography>
        </Alert>

        <Stack spacing={3}>
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Состояние загрузки
            </Typography>
            <Box display="flex" alignItems="center" gap={2}>
              <Box sx={{ flex: 1 }}>
                <LinearProgress 
                  variant={isLoading ? 'indeterminate' : 'determinate'} 
                  value={isLoading ? 0 : 100}
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </Box>
              <Typography>
                {isLoading ? 'Активен' : 'Не активен'}
              </Typography>
            </Box>
          </Paper>

          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Тестовые запросы
            </Typography>
            <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
              <Button
                variant="contained"
                onClick={simulateRequest}
                disabled={localLoading}
                startIcon={localLoading ? <ButtonLoader /> : <Zap size={18} />}
              >
                Одиночный запрос
              </Button>
              
              <Button
                variant="contained"
                color="secondary"
                onClick={simulateMultipleRequests}
                disabled={localLoading}
                startIcon={localLoading ? <ButtonLoader /> : <Layers size={18} />}
              >
                Множественные запросы
              </Button>
            </Stack>

            {result && (
              <Alert severity={result.includes('✅') ? 'success' : 'error'} sx={{ mt: 2 }}>
                {result}
              </Alert>
            )}
          </Paper>

          <Paper variant="outlined" sx={{ p: 3, bgcolor: '#f5f5f5' }}>
            <Box display="flex" gap={2}>
              <Info size={20} color="#666" />
              <Typography variant="body2" color="text.secondary">
                Глобальный лоадер автоматически отслеживает все HTTP запросы через axios интерцепторы.
                При множественных запросах лоадер остается активным до завершения последнего.
              </Typography>
            </Box>
          </Paper>
        </Stack>
      </Paper>
    </Container>
  );
};
```

### sampleapp-react/src/pages/LoginPage.tsx
```tsx
import { useEffect } from 'react';
import { Container, Paper, Typography, Box, Alert, Button } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { LoginForm } from '../components/LoginForm';
import { Lock } from 'lucide-react';

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';
  const onSuccess = () => {
    navigate(from, { replace: true });
  };
  const registered = location.state?.registered;

  useEffect(() => {
    // Очищаем state после показа сообщения
    if (registered) {
      window.history.replaceState({}, document.title);
    }
  }, [registered]);

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
          <Lock size={48} color="#3f51b5" />
          <Typography variant="h4" sx={{ mt: 2 }}>Вход</Typography>
        </Box>

        {registered && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Регистрация успешна! Теперь вы можете войти.
          </Alert>
        )}

        <LoginForm onSuccess={() => navigate('/')} />

        <Box textAlign="center" mt={2}>
          <Typography variant="body2">
            Нет аккаунта?{' '}
            <Button color="primary" onClick={() => navigate('/register')}>
              Зарегистрироваться
            </Button>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};
```

### sampleapp-react/src/pages/NotFoundPage.tsx
```tsx
import { Container, Paper, Typography, Box, Button } from '@mui/material';
import { Home, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper sx={{ p: 6, textAlign: 'center' }}>
        <AlertCircle size={80} color="#f44336" />
        
        <Typography variant="h1" sx={{ fontSize: '6rem', fontWeight: 'bold', color: '#f44336' }}>
          404
        </Typography>
        
        <Typography variant="h4" gutterBottom>
          Страница не найдена
        </Typography>
        
        <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>
          Запрашиваемая страница не существует или была перемещена.
        </Typography>

        <Button
          variant="contained"
          size="large"
          startIcon={<Home size={20} />}
          onClick={() => navigate('/')}
        >
          На главную
        </Button>
      </Paper>
    </Container>
  );
};
```

### sampleapp-react/src/pages/ProfilePage.tsx
```tsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Avatar,
  Chip,
  CircularProgress,
  Alert,
  Button,
  Divider,
  Card,
  CardContent,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  User as UserIcon,
  Mail,
  Calendar,
  Shield,
  Edit,
  ArrowLeft,
  Share2,
  Star,
  Award,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getUserById } from '../api/users';
import { type User } from '../types';

export const ProfilePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      if (!id) return;
      try {
        setLoading(true);
        setError(null);
        const data = await getUserById(parseInt(id));
        setUser(data);
      } catch (err) {
        setError('Не удалось загрузить профиль пользователя');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [id]);

  const handleBack = () => {
    navigate(-1);
  };

  const handleEdit = () => {
    if (user) {
      navigate(`/profile/${user.id}/edit`);
    }
  };

  const handleShare = () => {
    alert('Ссылка на профиль скопирована');
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error || !user) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error || 'Пользователь не найден'}
        </Alert>
        <Button startIcon={<ArrowLeft size={18} />} onClick={handleBack}>
          Назад
        </Button>
      </Container>
    );
  }

  const isOwnProfile = currentUser?.id === user.id;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Кнопка назад */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Button startIcon={<ArrowLeft size={18} />} onClick={handleBack}>
          Назад
        </Button>
        <Box>
          <Tooltip title="Поделиться">
            <IconButton onClick={handleShare}>
              <Share2 size={20} />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* Основная информация */}
      <Paper sx={{ p: 4, mb: 3 }}>
        <Box display="flex" flexDirection="column" alignItems="center">
          <Avatar
            sx={{
              width: 120,
              height: 120,
              bgcolor: isOwnProfile ? 'primary.main' : 'secondary.main',
              mb: 2,
              fontSize: '3rem',
            }}
          >
            {user.login.charAt(0).toUpperCase()}
          </Avatar>

          <Typography variant="h4" gutterBottom>
            {user.name || user.login}
          </Typography>

          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            @{user.login}
          </Typography>

          <Box display="flex" gap={1} mt={1}>
            {isOwnProfile && (
              <Chip
                icon={<Star size={14} />}
                label="Это вы"
                color="primary"
                size="small"
              />
            )}
            {user.token && (
              <Chip
                icon={<Shield size={14} />}
                label="JWT активен"
                color="success"
                size="small"
              />
            )}
          </Box>

          {isOwnProfile && (
            <Button
              variant="outlined"
              startIcon={<Edit size={18} />}
              onClick={handleEdit}
              sx={{ mt: 2 }}
            >
              Редактировать профиль
            </Button>
          )}
        </Box>
      </Paper>

      {/* Детальная информация */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(50% - 12px)' } }}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <UserIcon size={20} color="#3f51b5" />
                <Typography variant="h6">Основная информация</Typography>
              </Box>

              <Box display="flex" flexDirection="column" gap={2}>
                <Box display="flex" alignItems="center" gap={2}>
                  <Typography variant="body2" color="text.secondary" sx={{ minWidth: 80 }}>
                    ID:
                  </Typography>
                  <Typography variant="body1">{user.id}</Typography>
                </Box>

                <Box display="flex" alignItems="center" gap={2}>
                  <Typography variant="body2" color="text.secondary" sx={{ minWidth: 80 }}>
                    Логин:
                  </Typography>
                  <Typography variant="body1">{user.login}</Typography>
                </Box>

                <Box display="flex" alignItems="center" gap={2}>
                  <Typography variant="body2" color="text.secondary" sx={{ minWidth: 80 }}>
                    Имя:
                  </Typography>
                  <Typography variant="body1">{user.name || 'Не указано'}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(50% - 12px)' } }}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <Award size={20} color="#3f51b5" />
                <Typography variant="h6">Статистика</Typography>
              </Box>

              <Box display="flex" flexDirection="column" gap={2}>
                <Box display="flex" alignItems="center" gap={2}>
                  <Typography variant="body2" color="text.secondary" sx={{ minWidth: 80 }}>
                    Статус:
                  </Typography>
                  <Chip
                    size="small"
                    label={user.token ? "Активен" : "Не активен"}
                    color={user.token ? "success" : "default"}
                  />
                </Box>

                <Box display="flex" alignItems="center" gap={2}>
                  <Typography variant="body2" color="text.secondary" sx={{ minWidth: 80 }}>
                    Токен:
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
                    {user.token ? `${user.token.substring(0, 15)}...` : 'Нет'}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>

        {/* JWT токен (только для своего профиля) */}
        {isOwnProfile && currentUser?.token && (
          <Box sx={{ width: '100%' }}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" gap={1} mb={2}>
                  <Shield size={20} color="#4caf50" />
                  <Typography variant="h6">Ваш JWT токен</Typography>
                </Box>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    bgcolor: '#f5f5f5',
                    fontFamily: 'monospace',
                    fontSize: '0.75rem',
                    wordBreak: 'break-all',
                  }}
                >
                  {currentUser.token}
                </Paper>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                  Используется для авторизации запросов к API
                </Typography>
              </CardContent>
            </Card>
          </Box>
        )}
      </Box>
    </Container>
  );
};
```

### sampleapp-react/src/pages/RegisterPage.tsx
```tsx
import { useState, useEffect } from 'react';
import { Container, Paper, Typography, Box, Alert, Button } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { UserPlus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { RegisterForm } from '../components/RegisterForm';
import { PreventUnsavedChanges } from '../components/guards/PreventUnsavedChanges';

type FormData = {
  login: string;
  password: string;
  name: string;
};

export const RegisterPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { register: registerUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [showDialog, setShowDialog] = useState(false);
  
  const { register, handleSubmit, watch, formState, setError, clearErrors } = useForm<FormData>({
    mode: 'onChange',
    defaultValues: {
      login: '',
      password: '',
      name: '',
    },
  });

  const { errors, touchedFields, isValid, isDirty } = formState;
  const loginValue = watch('login');

  // Очищаем ошибку для логина при изменении
  useEffect(() => {
    if (loginValue !== 'admin') {
      clearErrors('login');
    }
  }, [loginValue, clearErrors]);

  const validateLogin = (value: string) => {
    if (!value) return 'Логин обязателен';
    if (value.length < 3) return 'Минимум 3 символа';
    if (value === 'admin') return 'Недопустимый логин пользователя';
    return undefined;
  };

  const validatePassword = (value: string) => {
    if (!value) return 'Пароль обязателен';
    if (value.length < 3) return 'Минимум 3 символа';
    if (value.length > 8) return 'Максимум 8 символов';
    return undefined;
  };

  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);
      setServerError('');
      await registerUser(data);
      navigate('/login', { state: { registered: true } });
    } catch (err: any) {
      const errors = err.response?.data?.errors;
      if (errors) {
        if (errors.Login) {
          setError('login', { type: 'manual', message: errors.Login[0] });
        }
        setServerError('Проверьте правильность заполнения полей');
      } else {
        setServerError(err.response?.data?.message || 'Ошибка регистрации');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <PreventUnsavedChanges isDirty={isDirty && !loading}>
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <Paper sx={{ p: 4 }}>
          <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
            <UserPlus size={48} color="#3f51b5" />
            <Typography variant="h4" sx={{ mt: 2 }}>Регистрация</Typography>
          </Box>

          {location.state?.success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              Регистрация успешна! Теперь вы можете войти.
            </Alert>
          )}

          {serverError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {serverError}
            </Alert>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {/* Поля формы (как в RegisterForm) */}
              <Button
                type="submit"
                variant="contained"
                disabled={!isValid || loading}
              >
                {loading ? 'Регистрация...' : 'Зарегистрироваться'}
              </Button>
            </Box>
          </form>

          {isDirty && (
            <Alert severity="info" sx={{ mt: 2 }}>
              ✏️ У вас есть несохраненные изменения
            </Alert>
          )}

          <Box textAlign="center" mt={2}>
            <Typography variant="body2">
              Уже есть аккаунт?{' '}
              <Button color="primary" onClick={() => navigate('/login')}>
                Войти
              </Button>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </PreventUnsavedChanges>
  );
};
```

### sampleapp-react/src/pages/ServerErrorPage.tsx
```tsx
import { Container, Paper, Typography, Box, Button, Alert } from '@mui/material';
import { Home, RefreshCw, AlertTriangle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export const ServerErrorPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const error = location.state?.error;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper sx={{ p: 6, textAlign: 'center' }}>
        <AlertTriangle size={80} color="#f44336" />
        
        <Typography variant="h1" sx={{ fontSize: '6rem', fontWeight: 'bold', color: '#f44336' }}>
          500
        </Typography>
        
        <Typography variant="h4" gutterBottom>
          Ошибка сервера
        </Typography>
        
        <Typography variant="body1" color="text.secondary" paragraph>
          Произошла внутренняя ошибка сервера. Пожалуйста, попробуйте позже.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 4, textAlign: 'left' }}>
            <Typography variant="body2" component="pre" sx={{ fontFamily: 'monospace' }}>
              {JSON.stringify(error, null, 2)}
            </Typography>
          </Alert>
        )}

        <Box display="flex" gap={2} justifyContent="center">
          <Button
            variant="contained"
            startIcon={<Home size={20} />}
            onClick={() => navigate('/')}
          >
            На главную
          </Button>
          
          <Button
            variant="outlined"
            startIcon={<RefreshCw size={20} />}
            onClick={() => window.location.reload()}
          >
            Обновить
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};
```

### sampleapp-react/src/pages/TableDemoPage.tsx
```tsx
import {
  Container,
  Typography,
  Box,
  Paper,
  Card,
  CardContent,
  Alert,
  Button,
  Chip,
} from '@mui/material';
import {
  Table2,
  Search,
  ArrowUpDown,
  LayoutList,
} from 'lucide-react';
import { useUsers } from '../hooks/useUsers';
import { UsersTable } from '../components/UsersTable';
import { SearchBar } from '../components/SearchBar';
import { PaginationControls } from '../components/PaginationControls';

export const TableDemoPage = () => {
  const {
    users,
    filteredCount,
    totalCount,
    sortConfig,
    requestSort,
    searchText,
    handleSearch,
    clearSearch,
    page,
    rowsPerPage,
    rowsPerPageOptions,
    handleChangePage,
    handleChangeRowsPerPage,
    from,
    to,
  } = useUsers();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" gutterBottom align="center">
        Демо таблицы
      </Typography>
      
      <Typography variant="subtitle1" color="text.secondary" paragraph align="center">
        Сортировка, поиск и пагинация в действии
      </Typography>

      {/* Карточки с описанием фич — заменяем Grid на Grid-контейнер из Box */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 3,
          mb: 4,
        }}
      >
        <Card>
          <CardContent>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <ArrowUpDown size={20} color="#3f51b5" />
              <Typography variant="h6">Сортировка</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Нажмите на заголовки столбцов для сортировки.
              Активный столбец подсвечивается.
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <Search size={20} color="#3f51b5" />
              <Typography variant="h6">Поиск</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Поиск по логину, имени или ID.
              Количество результатов обновляется в реальном времени.
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <LayoutList size={20} color="#3f51b5" />
              <Typography variant="h6">Пагинация</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Настраиваемое количество строк на странице.
              Показывает текущий диапазон записей.
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Paper sx={{ p: 3 }}>
        <Box display="flex" alignItems="center" gap={2} mb={3}>
          <Table2 size={24} color="#3f51b5" />
          <Typography variant="h5">Таблица пользователей</Typography>
          <Box flex={1} />
          <Chip
            label={`Всего: ${totalCount}`}
            color="primary"
            variant="outlined"
          />
          <Chip
            label={`На странице: ${users.length}`}
            color="secondary"
            variant="outlined"
          />
        </Box>

        <SearchBar
          value={searchText}
          onChange={handleSearch}
          placeholder="Поиск по таблице..."
        />

        <Box display="flex" justifyContent="space-between" alignItems="center" my={2}>
          <Typography variant="body2" color="text.secondary">
            Показаны {from}-{to} из {filteredCount}
          </Typography>
          {searchText && (
            <Button size="small" onClick={clearSearch}>
              Очистить поиск
            </Button>
          )}
        </Box>

        <UsersTable
          users={users}
          sortConfig={sortConfig}
          onSort={requestSort}
        />

        {filteredCount > 0 && (
          <PaginationControls
            count={filteredCount}
            page={page}
            rowsPerPage={rowsPerPage}
            rowsPerPageOptions={rowsPerPageOptions}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        )}

        {filteredCount === 0 && (
          <Alert severity="info" sx={{ mt: 2 }}>
            Ничего не найдено. Попробуйте изменить параметры поиска.
          </Alert>
        )}
      </Paper>
    </Container>
  );
};
```

### sampleapp-react/src/pages/UsersPage.tsx
```tsx
import {
  Container,
  Typography,
  Box,
  Button,
  Paper,
  Chip,
  Stack,
  Badge,
} from '@mui/material';
import {
  RefreshCw,
  Users as UsersIcon,
  Filter,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { useUsers } from '../hooks/useUsers';
import { useLoading } from '../contexts/LoadingContext';
import { useAuth } from '../contexts/AuthContext';
import { UsersTable } from '../components/UsersTable';
import { SearchBar } from '../components/SearchBar';
import { PaginationControls } from '../components/PaginationControls';
import { ErrorMessage } from '../components/ErrorMessage';
import { ButtonLoader } from '../components/ButtonLoader';

export const UsersPage = () => {
  const {
    users,
    filteredCount,
    totalCount,
    error,
    refetch,
    sortConfig,
    requestSort,
    searchText,
    handleSearch,
    clearSearch,
    page,
    rowsPerPage,
    rowsPerPageOptions,
    handleChangePage,
    handleChangeRowsPerPage,
    from,
    to,
  } = useUsers();

  const { isLoading } = useLoading();
  const { token } = useAuth();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper sx={{ p: 3 }}>
        {/* Заголовок */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Box display="flex" alignItems="center" gap={2}>
            <UsersIcon size={28} color="#3f51b5" />
            <Typography variant="h4">
              Пользователи
            </Typography>
            <Chip
              label={`Всего: ${totalCount}`}
              size="small"
              color="primary"
              variant="outlined"
            />
            {searchText && (
              <Chip
                label={`Найдено: ${filteredCount}`}
                size="small"
                color="success"
                variant="outlined"
                onDelete={clearSearch}
              />
            )}
          </Box>
          
          <Button
            variant="contained"
            onClick={() => refetch()}
            disabled={isLoading}
            startIcon={isLoading ? <ButtonLoader /> : <RefreshCw size={18} />}
          >
            {isLoading ? 'Загрузка...' : 'Обновить'}
          </Button>
        </Box>

        {/* Поиск */}
        <Box mb={3}>
          <SearchBar
            value={searchText}
            onChange={handleSearch}
            placeholder="Поиск по логину, имени или ID..."
            disabled={isLoading}
          />
        </Box>

        {/* Информация о текущей странице */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="body2" color="text.secondary">
            Показаны записи {from}-{to} из {filteredCount}
          </Typography>
          
          {sortConfig.key && (
            <Chip
              icon={sortConfig.direction === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              label={`Сортировка по ${sortConfig.key} (${sortConfig.direction === 'asc' ? 'возр' : 'убыв'})`}
              size="small"
              variant="outlined"
              onDelete={() => requestSort('id')}
            />
          )}
        </Box>

        {error && <ErrorMessage message={error} onRetry={refetch} />}

        {/* Таблица */}
        <UsersTable
          users={users}
          sortConfig={sortConfig}
          onSort={requestSort}
        />

        {/* Пагинация */}
        {filteredCount > 0 && (
          <PaginationControls
            count={filteredCount}
            page={page}
            rowsPerPage={rowsPerPage}
            rowsPerPageOptions={rowsPerPageOptions}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        )}

        {/* Информация о JWT */}
        {token && (
          <Box mt={2} p={2} bgcolor="#f5f5f5" borderRadius={1}>
            <Typography variant="caption" color="text.secondary">
              JWT токен активен • Запросы авторизованы
            </Typography>
          </Box>
        )}
      </Paper>
    </Container>
  );
};
```

### sampleapp-react/src/utils/validators.ts
```ts
// Запрет на логин admin
export const validateLoginNotAdmin = (value: string) => {
  if (value === 'admin') {
    return 'Недопустимый логин пользователя';
  }
  return undefined;
};

// Проверка длины пароля
export const validatePassword = (value: string) => {
  if (!value) return 'Пароль обязателен';
  if (value.length < 3) return 'Минимум 3 символа';
  if (value.length > 8) return 'Максимум 8 символов';
  if (value === '123') return 'Слишком простой пароль';
  return undefined;
};

// Проверка логина
export const validateLogin = (value: string) => {
  if (!value) return 'Логин обязателен';
  if (value.length < 3) return 'Минимум 3 символа';
  if (value === 'admin') return 'Недопустимый логин пользователя';
  return undefined;
};

// Проверка имени
export const validateName = (value: string) => {
  if (value && value.length < 2) return 'Минимум 2 символа';
  return undefined;
};
```

### SampleApp.API/appsettings.json
```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "TokenPublicKey":"tokentokentokentokentokentokentokentokentokentokentokentokentokentoken",
  "AllowedHosts": "*",
  "ConnectionStrings": {
    "PostgreSQL": "Host=127.0.0.1;Port=5432;Database=sampleapp_db;Username=postgres;Password=order1488"
  },
  "Kestrel": {
    "Endpoints": {
      "Http": {
        "Url": "http://localhost:5003"
      },
      "Https": {
        "Url": "https://localhost:5004",
        "Certificate": {
          "Path": "C:\\Program Files\\Certification\\localhost+2.pem",
          "KeyPath": "C:\\Program Files\\Certification\\localhost+2-key.pem"
        }
      }
    }
  }
}

```

### SampleApp.API/Program.cs
```cs
using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.JSInterop;
using Microsoft.OpenApi;
using Microsoft.OpenApi.Models;
using SampleApp.API.Data;
using SampleApp.API.Extensions;
using SampleApp.API.Interfaces;
using SampleApp.API.Repositories;
using SampleApp.API.Services;

var builder = WebApplication.CreateBuilder(args);
builder.WebHost.UseUrls("http://localhost:5003", "https://localhost:5004");
builder.Services.AddControllers();
builder.Services.AddSwaggerGen();
builder.Services.AddScoped<IUserRepository, UsersRepository>(); // Добавьте эту строку
builder.Services.AddScoped<TokenService>(); // Добавьте эту строку
builder.Services.AddSingleton<IRoleRepository, RolesMemoryRepository>();
builder.Services.AddCors();
builder.Services.AddDbContext<SampleAppContext>(o =>
    o.UseNpgsql(builder.Configuration["ConnectionStrings:PostgreSQL"])
);
builder.Services.AddJwtServices(builder.Configuration);

var app = builder.Build();
app.UseSwagger();
app.UseSwaggerUI();
app.UseCors(o => o.AllowAnyOrigin().AllowAnyHeader());
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.Run();
```

### SampleApp.API/SampleApp.API.csproj
```csproj
<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>

  <ItemGroup>
    <PackageReference Include="Bogus" Version="35.6.5" />

    <PackageReference Include="FluentValidation" Version="12.1.0" />

    <PackageReference Include="Microsoft.AspNetCore.Authentication.JwtBearer" Version="9.0.0" />

    <PackageReference Include="Microsoft.EntityFrameworkCore" Version="9.0.0" />

    <PackageReference Include="Microsoft.EntityFrameworkCore.Design" Version="9.0.0">
      <IncludeAssets>runtime; build; native; contentfiles; analyzers; buildtransitive</IncludeAssets>
      <PrivateAssets>all</PrivateAssets>
    </PackageReference>

    <PackageReference Include="Microsoft.EntityFrameworkCore.Tools" Version="9.0.0">
      <IncludeAssets>runtime; build; native; contentfiles; analyzers; buildtransitive</IncludeAssets>
      <PrivateAssets>all</PrivateAssets>
    </PackageReference>

    <PackageReference Include="Microsoft.IdentityModel.Tokens" Version="8.15.0" />

    <PackageReference Include="Npgsql.EntityFrameworkCore.PostgreSQL" Version="9.0.0" />

    <PackageReference Include="Swashbuckle.AspNetCore" Version="9.0.0" />

    <PackageReference Include="System.IdentityModel.Tokens.Jwt" Version="8.15.0" />
    <PackageReference Include="Swashbuckle.AspNetCore.SwaggerGen" Version="9.0.0" />
    <PackageReference Include="Swashbuckle.AspNetCore.SwaggerUI" Version="9.0.0" />
  </ItemGroup>
</Project>
```

### SampleApp.API/Controllers/RolesController.cs
```cs
using Microsoft.AspNetCore.Mvc;
using SampleApp.API.Entities;
using SampleApp.API.Interfaces;
using SampleApp.API.Validations;

namespace SampleApp.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RolesController : ControllerBase
{
    private readonly IRoleRepository _repo;

    public RolesController(IRoleRepository repo)
    {
        _repo = repo;
    }

    [HttpPost]
    public ActionResult CreateRole(Role role)
    {
        var validator = new RoleValidator();
        var result = validator.Validate(role);

        if (!result.IsValid)
        {
            throw new Exception($"{result.Errors.First().ErrorMessage}");
        }
        return Ok(_repo.CreateRole(role));
    }

    [HttpGet]
    public ActionResult GetRoles()
    {
        return Ok(_repo.GetRoles());
    }

    [HttpPut]
    public ActionResult UpdateRole(Role role)
    {
        return Ok(_repo.EditRole(role, role.Id));
    }

    [HttpGet("{id}")]
    public ActionResult GetRoleById(int id)
    {
        return Ok(_repo.FindRoleById(id));
    }

    [HttpDelete("{id}")]
    public ActionResult DeleteRole(int id)
    {
        return Ok(_repo.DeleteRole(id));
    }
}
```

### SampleApp.API/Controllers/SeedController.cs
```cs
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Cryptography;
using System.Text;
using System.Threading.Tasks;
using Bogus;
using Microsoft.AspNetCore.Mvc;
using SampleApp.API.Data;
using SampleApp.API.Dto;
using SampleApp.API.Entities;
using SampleApp.API.Services;

namespace SampleApp.API.Controllers
{
    public class SeedController : ControllerBase
    {
        private readonly SampleAppContext _db;
        private readonly TokenService _token;

        public SeedController(SampleAppContext db, TokenService token)
        {
            _db = db;
            _token = token;
        }

        [HttpGet("generate")]
        public ActionResult SeedUsers()
        {
            using var hmac = new HMACSHA256();

            Faker<UserDto> _faker = new Faker<UserDto>("en")
                .RuleFor(u => u.Login, f => GenerateLogin(f).Trim())
                .RuleFor(u => u.Password, f => GeneratePassword(f).Trim().Replace(" ", ""));

            string GenerateLogin(Faker faker)
            {
                return faker.Random.Word() + faker.Random.Number(3, 5);
            }

            string GeneratePassword(Faker faker)
            {
                return faker.Random.Word() + faker.Random.Number(3, 5);
            }

            var users = _faker.Generate(100).Where(u => u.Login.Length > 4 && u.Login.Length <= 10);

            List<User> userToDb = new List<User>();

            try
            {
                foreach (var user in users)
                {
                    var u = new User()
                    {
                        Login = user.Login,
                        PasswordHash = hmac.ComputeHash(Encoding.UTF8.GetBytes(user.Password)),
                        PasswordSalt = hmac.Key,
                        Token = _token.CreateToken(user.Login),
                    };
                    userToDb.Add(u);
                }
                _db.Users.AddRange(userToDb);
                _db.SaveChanges();
            }
            catch (Exception ex)
            {
                Console.WriteLine($"{ex.InnerException!.Message}");
            }

            return Ok(userToDb);
        }
    }
}
```

### SampleApp.API/Controllers/TokenController.cs
```cs
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;

namespace SampleApp.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TokenController : ControllerBase
    {
        private readonly IConfiguration _config;

        public TokenController(IConfiguration config)
        {
            _config = config;
        }

        [HttpGet]
        public IActionResult GenerateToken()
        {
            var claims = new List<Claim> { new Claim(ClaimTypes.Name, "user") };
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["TokenPublicKey"]!));

            // создаем JWT-токен
            var jwt = new JwtSecurityToken(
                // issuer: _config["Jwt:Issuer"],
                // audience: _config["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.Add(TimeSpan.FromDays(365)),
                signingCredentials: new SigningCredentials(key, SecurityAlgorithms.HmacSha256)
            );

            return Ok(new JwtSecurityTokenHandler().WriteToken(jwt));
        }
    }
}
```

### SampleApp.API/Controllers/UsersController.cs
```cs
using System.Net.WebSockets;
using System.Security.Cryptography;
using System.Text;
using System.Linq;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SampleApp.API.Dto;
using SampleApp.API.Entities;
using SampleApp.API.Interfaces;
using SampleApp.API.Services;
using SampleApp.API.Validations;

namespace SampleApp.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly IUserRepository _repo;
    private readonly ITokenService _token;
    private HMACSHA256 hmac = new HMACSHA256();

    [HttpGet("check-login")]
    public ActionResult CheckLoginUnique([FromQuery] string login)
    {
        var exists = _repo.GetUsers().Any(u => u.Login == login);
        return Ok(new { isUnique = !exists });
    }

    public UsersController(IUserRepository repo, TokenService token)
    {
        _repo = repo;
        _token = token;
    }

    [HttpPost]
    public ActionResult CreateUser(UserDto userDto)
    {
        var user = new User()
        {
            Login = userDto.Login,
            PasswordHash = hmac.ComputeHash(Encoding.UTF8.GetBytes(userDto.Password)),
            PasswordSalt = hmac.Key,
            Name = "",
            Token = _token.CreateToken(userDto.Login),
        };

        var validator = new UserValidator();
        var result = validator.Validate(user);

        if (!result.IsValid)
        {
            return BadRequest(result.Errors.First().ErrorMessage);
        }

        var createdUser = _repo.CreateUser(user);
        return Ok(createdUser);
    }

    //[Authorize]
    [HttpGet]
    public ActionResult GetUsers()
    {
        return Ok(_repo.GetUsers());
    }

    [HttpPost("Login")]
    public ActionResult Login(UserDto userDto)
    {
        var user = _repo.FindUserByLogin(userDto.Login);
        return CheckPasswordHash(userDto, user);
    }

    [HttpPut]
    public ActionResult UpdateUser(User user)
    {
        return Ok(_repo.EditUser(user, user.Id));
    }

    [HttpGet("{id}")]
    public ActionResult GetUserById(int id)
    {
        return Ok(_repo.FindUserById(id));
    }

    [HttpDelete("{id}")]
    public ActionResult DeleteUser(int id)
    {
        return Ok(_repo.DeleteUser(id));
    }

    private ActionResult CheckPasswordHash(UserDto userDto, User user)
    {
        using var hmac = new HMACSHA256(user.PasswordSalt);
        var computedHash = hmac.ComputeHash(Encoding.UTF8.GetBytes(userDto.Password));

        for (int i = 0; i < computedHash.Length; i++)
        {
            if (computedHash[i] != user.PasswordHash[i])
            {
                return Unauthorized($"Неправильный пароль");
            }
        }

        return Ok(user);
    }
}
```

### SampleApp.API/Data/SampleAppContext.cs
```cs
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using SampleApp.API.Entities;

namespace SampleApp.API.Data
{
    public class SampleAppContext : DbContext
    {
        public DbSet<User> Users { get; set; }
        public DbSet<Relation> Relations {get; set;}

        public SampleAppContext()
        {
            Database.EnsureCreated();
        }

        public SampleAppContext(DbContextOptions<SampleAppContext> opt)
            : base(opt) { }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseNpgsql("Host=localhost;Port=5432;Database=06ip232;Username=06ip232;Password=06ip232");
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Relation>(entity =>
        {
            entity.HasKey(e => e.Id);

            // Внешний ключ для Followed (пользователь, на которого подписываются)
            entity
                .HasOne(e => e.Followed)
                .WithMany(u => u.FollowedRelations)
                .HasForeignKey(e => e.FollowedId)
                .OnDelete(DeleteBehavior.Restrict);

            // Внешний ключ для Follower (пользователь, который подписывается)
            entity
                .HasOne(e => e.Follower)
                .WithMany(u => u.FollowedRelations)
                .HasForeignKey(e => e.FollowerId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasIndex(e => new { e.FollowerId, e.FollowedId }).IsUnique();

            //Check constraint
            entity.ToTable(t =>
                t.HasCheckConstraint("CK_Relation_SelfFollow", "\"FollowedId\" != \"FollowerId\"")
            );

            // entity.HasCheckConstraint("CK_Relation_SelfFollow", "FollowedId != FollowerId");

            entity.HasIndex(e => e.FollowerId);
            entity.HasIndex(e => e.FollowedId);
        });
        }
    }
}
```

### SampleApp.API/Dto/UserDto.cs
```cs
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace SampleApp.API.Dto
{
    public class UserDto
    {
        public string Login { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }
}
```

### SampleApp.API/Entities/Base.cs
```cs
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace SampleApp.API.Entities
{
    public abstract class Base
    {
        public int Id { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
```

### SampleApp.API/Entities/Relation.cs
```cs
using SampleApp.API.Entities;

public class Relation : Base
{
    public User? Followed { get; set; }
    public int FollowedId { get; set; }

    public User? Follower { get; set; }
    public int FollowerId { get; set; }

    public Relation(int followerId, int followedId)
    {
        FollowedId = followedId;
        FollowerId = followerId;

        if (FollowedId == FollowerId)
            throw new Exception("Пользователь не может быть подписан сам на себя");
    }
}
```

### SampleApp.API/Entities/Role.cs
```cs
namespace SampleApp.API.Entities;

public class Role
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
}
```

### SampleApp.API/Entities/User.cs
```cs
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace SampleApp.API.Entities;

public class User : Base
{
    public string Name { get; set; } = string.Empty;
    public required string Login { get; set; } = string.Empty;
    public byte[] PasswordHash { get; set; }
    public byte[] PasswordSalt { get; set; }
    public string Token { get; set; }
    public IEnumerable<Relation>? FollowedRelations { get; set; }
}
```

### SampleApp.API/Extensions/JwtServices.cs
```cs
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;

namespace SampleApp.API.Extensions;

public static class JwtServices
{
    public static IServiceCollection AddJwtServices(
        this IServiceCollection services,
        IConfiguration configuration
    )
    {
        services.AddSwaggerGen(c =>
        {
            c.SwaggerDoc("v1", new OpenApiInfo { Title = "Приложение", Version = "v2024" });
            c.AddSecurityDefinition(
                "Bearer",
                new OpenApiSecurityScheme
                {
                    Description = "Authorization using jwt token. Example: \"Bearer {token}\"",
                    Name = "Authorization",
                    In = ParameterLocation.Header,
                    Type = SecuritySchemeType.ApiKey,
                }
            );
            c.AddSecurityRequirement(
                new OpenApiSecurityRequirement
                {
                    {
                        new OpenApiSecurityScheme
                        {
                            Reference = new OpenApiReference
                            {
                                Type = ReferenceType.SecurityScheme,
                                Id = "Bearer",
                            },
                        },
                        new string[] { }
                    },
                }
            );
        });
        services
            .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
            .AddJwtBearer(options =>
            {
                options.SaveToken = true;
                options.RequireHttpsMetadata = false;
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = false,
                    ValidateAudience = false,
                    ValidateLifetime = false,
                    ValidateIssuerSigningKey = true,

                    IssuerSigningKey = new SymmetricSecurityKey(
                        Encoding.UTF8.GetBytes(configuration["TokenPublicKey"]!)
                    ),
                };
            });
        services.AddAuthorization();

        return services;
    }
}
```

### SampleApp.API/Interfaces/IRoleRepository.cs
```cs
using SampleApp.API.Entities;

namespace SampleApp.API.Interfaces;

public interface IRoleRepository
{
    Role CreateRole(Role role);
    List<Role> GetRoles();
    Role EditRole(Role role, int id);
    bool DeleteRole(int id);
    Role FindRoleById(int id);
}
```

### SampleApp.API/Interfaces/ITokenService.cs
```cs
namespace SampleApp.API.Interfaces
{
    public interface ITokenService
    {
        string CreateToken(string UserLogin);
    }
}
```

### SampleApp.API/Interfaces/IUserRepository.cs
```cs
using SampleApp.API.Entities;

namespace SampleApp.API.Interfaces;

public interface IUserRepository
{
    User CreateUser(User user);
    List<User> GetUsers();
    User EditUser(User user, int id);
    bool DeleteUser(int id);
    User FindUserById(int id);
    User FindUserByLogin(string login);
}
```

### SampleApp.API/Migrations/20251126075923_Init.cs
```cs
﻿using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace SampleApp.API.Migrations
{
    /// <inheritdoc />
    public partial class Init : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Name = table.Column<string>(type: "text", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.Id);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Users");
        }
    }
}
```

### SampleApp.API/Migrations/20251126075923_Init.Designer.cs
```cs
﻿// <auto-generated />
using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;
using SampleApp.API.Data;

#nullable disable

namespace SampleApp.API.Migrations
{
    [DbContext(typeof(SampleAppContext))]
    [Migration("20251126075923_Init")]
    partial class Init
    {
        /// <inheritdoc />
        protected override void BuildTargetModel(ModelBuilder modelBuilder)
        {
#pragma warning disable 612, 618
            modelBuilder
                .HasAnnotation("ProductVersion", "9.0.0")
                .HasAnnotation("Relational:MaxIdentifierLength", 63);

            NpgsqlModelBuilderExtensions.UseIdentityByDefaultColumns(modelBuilder);

            modelBuilder.Entity("SampleApp.API.Entities.User", b =>
                {
                    b.Property<int>("Id")
                        .ValueGeneratedOnAdd()
                        .HasColumnType("integer");

                    NpgsqlPropertyBuilderExtensions.UseIdentityByDefaultColumn(b.Property<int>("Id"));

                    b.Property<DateTime>("CreatedAt")
                        .HasColumnType("timestamp with time zone");

                    b.Property<string>("Name")
                        .IsRequired()
                        .HasColumnType("text");

                    b.Property<DateTime>("UpdatedAt")
                        .HasColumnType("timestamp with time zone");

                    b.HasKey("Id");

                    b.ToTable("Users");
                });
#pragma warning restore 612, 618
        }
    }
}
```

### SampleApp.API/Migrations/20251126080029_AddLoginAndPasswordToUsers.cs
```cs
﻿using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SampleApp.API.Migrations
{
    /// <inheritdoc />
    public partial class AddLoginAndPasswordToUsers : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Login",
                table: "Users",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<byte[]>(
                name: "PasswordHash",
                table: "Users",
                type: "bytea",
                nullable: false,
                defaultValue: new byte[0]);

            migrationBuilder.AddColumn<byte[]>(
                name: "PasswordSalt",
                table: "Users",
                type: "bytea",
                nullable: false,
                defaultValue: new byte[0]);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Login",
                table: "Users");

            migrationBuilder.DropColumn(
                name: "PasswordHash",
                table: "Users");

            migrationBuilder.DropColumn(
                name: "PasswordSalt",
                table: "Users");
        }
    }
}
```

### SampleApp.API/Migrations/20251126080029_AddLoginAndPasswordToUsers.Designer.cs
```cs
﻿// <auto-generated />
using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;
using SampleApp.API.Data;

#nullable disable

namespace SampleApp.API.Migrations
{
    [DbContext(typeof(SampleAppContext))]
    [Migration("20251126080029_AddLoginAndPasswordToUsers")]
    partial class AddLoginAndPasswordToUsers
    {
        /// <inheritdoc />
        protected override void BuildTargetModel(ModelBuilder modelBuilder)
        {
#pragma warning disable 612, 618
            modelBuilder
                .HasAnnotation("ProductVersion", "9.0.0")
                .HasAnnotation("Relational:MaxIdentifierLength", 63);

            NpgsqlModelBuilderExtensions.UseIdentityByDefaultColumns(modelBuilder);

            modelBuilder.Entity("SampleApp.API.Entities.User", b =>
                {
                    b.Property<int>("Id")
                        .ValueGeneratedOnAdd()
                        .HasColumnType("integer");

                    NpgsqlPropertyBuilderExtensions.UseIdentityByDefaultColumn(b.Property<int>("Id"));

                    b.Property<DateTime>("CreatedAt")
                        .HasColumnType("timestamp with time zone");

                    b.Property<string>("Login")
                        .IsRequired()
                        .HasColumnType("text");

                    b.Property<string>("Name")
                        .IsRequired()
                        .HasColumnType("text");

                    b.Property<byte[]>("PasswordHash")
                        .IsRequired()
                        .HasColumnType("bytea");

                    b.Property<byte[]>("PasswordSalt")
                        .IsRequired()
                        .HasColumnType("bytea");

                    b.Property<DateTime>("UpdatedAt")
                        .HasColumnType("timestamp with time zone");

                    b.HasKey("Id");

                    b.ToTable("Users");
                });
#pragma warning restore 612, 618
        }
    }
}
```

### SampleApp.API/Migrations/20251126093003_TokenToUsers.cs
```cs
﻿using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SampleApp.API.Migrations
{
    /// <inheritdoc />
    public partial class TokenToUsers : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Token",
                table: "Users",
                type: "text",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Token",
                table: "Users");
        }
    }
}
```

### SampleApp.API/Migrations/20251126093003_TokenToUsers.Designer.cs
```cs
﻿// <auto-generated />
using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;
using SampleApp.API.Data;

#nullable disable

namespace SampleApp.API.Migrations
{
    [DbContext(typeof(SampleAppContext))]
    [Migration("20251126093003_TokenToUsers")]
    partial class TokenToUsers
    {
        /// <inheritdoc />
        protected override void BuildTargetModel(ModelBuilder modelBuilder)
        {
#pragma warning disable 612, 618
            modelBuilder
                .HasAnnotation("ProductVersion", "9.0.0")
                .HasAnnotation("Relational:MaxIdentifierLength", 63);

            NpgsqlModelBuilderExtensions.UseIdentityByDefaultColumns(modelBuilder);

            modelBuilder.Entity("SampleApp.API.Entities.User", b =>
                {
                    b.Property<int>("Id")
                        .ValueGeneratedOnAdd()
                        .HasColumnType("integer");

                    NpgsqlPropertyBuilderExtensions.UseIdentityByDefaultColumn(b.Property<int>("Id"));

                    b.Property<DateTime>("CreatedAt")
                        .HasColumnType("timestamp with time zone");

                    b.Property<string>("Login")
                        .IsRequired()
                        .HasColumnType("text");

                    b.Property<string>("Name")
                        .IsRequired()
                        .HasColumnType("text");

                    b.Property<byte[]>("PasswordHash")
                        .IsRequired()
                        .HasColumnType("bytea");

                    b.Property<byte[]>("PasswordSalt")
                        .IsRequired()
                        .HasColumnType("bytea");

                    b.Property<string>("Token")
                        .IsRequired()
                        .HasColumnType("text");

                    b.Property<DateTime>("UpdatedAt")
                        .HasColumnType("timestamp with time zone");

                    b.HasKey("Id");

                    b.ToTable("Users");
                });
#pragma warning restore 612, 618
        }
    }
}
```

### SampleApp.API/Migrations/20251126114946_AddTokenToUsers.cs
```cs
﻿using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SampleApp.API.Migrations
{
    /// <inheritdoc />
    public partial class AddTokenToUsers : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {

        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {

        }
    }
}
```

### SampleApp.API/Migrations/20251126114946_AddTokenToUsers.Designer.cs
```cs
﻿// <auto-generated />
using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;
using SampleApp.API.Data;

#nullable disable

namespace SampleApp.API.Migrations
{
    [DbContext(typeof(SampleAppContext))]
    [Migration("20251126114946_AddTokenToUsers")]
    partial class AddTokenToUsers
    {
        /// <inheritdoc />
        protected override void BuildTargetModel(ModelBuilder modelBuilder)
        {
#pragma warning disable 612, 618
            modelBuilder
                .HasAnnotation("ProductVersion", "9.0.0")
                .HasAnnotation("Relational:MaxIdentifierLength", 63);

            NpgsqlModelBuilderExtensions.UseIdentityByDefaultColumns(modelBuilder);

            modelBuilder.Entity("SampleApp.API.Entities.User", b =>
                {
                    b.Property<int>("Id")
                        .ValueGeneratedOnAdd()
                        .HasColumnType("integer");

                    NpgsqlPropertyBuilderExtensions.UseIdentityByDefaultColumn(b.Property<int>("Id"));

                    b.Property<DateTime>("CreatedAt")
                        .HasColumnType("timestamp with time zone");

                    b.Property<string>("Login")
                        .IsRequired()
                        .HasColumnType("text");

                    b.Property<string>("Name")
                        .IsRequired()
                        .HasColumnType("text");

                    b.Property<byte[]>("PasswordHash")
                        .IsRequired()
                        .HasColumnType("bytea");

                    b.Property<byte[]>("PasswordSalt")
                        .IsRequired()
                        .HasColumnType("bytea");

                    b.Property<string>("Token")
                        .IsRequired()
                        .HasColumnType("text");

                    b.Property<DateTime>("UpdatedAt")
                        .HasColumnType("timestamp with time zone");

                    b.HasKey("Id");

                    b.ToTable("Users");
                });
#pragma warning restore 612, 618
        }
    }
}
```

### SampleApp.API/Migrations/20260331095158_Relation.cs
```cs
﻿using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SampleApp.API.Migrations
{
    /// <inheritdoc />
    public partial class Relation : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {

        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {

        }
    }
}
```

### SampleApp.API/Migrations/20260331095158_Relation.Designer.cs
```cs
﻿// <auto-generated />
using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;
using SampleApp.API.Data;

#nullable disable

namespace SampleApp.API.Migrations
{
    [DbContext(typeof(SampleAppContext))]
    [Migration("20260331095158_Relation")]
    partial class Relation
    {
        /// <inheritdoc />
        protected override void BuildTargetModel(ModelBuilder modelBuilder)
        {
#pragma warning disable 612, 618
            modelBuilder
                .HasAnnotation("ProductVersion", "9.0.0")
                .HasAnnotation("Relational:MaxIdentifierLength", 63);

            NpgsqlModelBuilderExtensions.UseIdentityByDefaultColumns(modelBuilder);

            modelBuilder.Entity("SampleApp.API.Entities.User", b =>
                {
                    b.Property<int>("Id")
                        .ValueGeneratedOnAdd()
                        .HasColumnType("integer");

                    NpgsqlPropertyBuilderExtensions.UseIdentityByDefaultColumn(b.Property<int>("Id"));

                    b.Property<DateTime>("CreatedAt")
                        .HasColumnType("timestamp with time zone");

                    b.Property<string>("Login")
                        .IsRequired()
                        .HasColumnType("text");

                    b.Property<string>("Name")
                        .IsRequired()
                        .HasColumnType("text");

                    b.Property<byte[]>("PasswordHash")
                        .IsRequired()
                        .HasColumnType("bytea");

                    b.Property<byte[]>("PasswordSalt")
                        .IsRequired()
                        .HasColumnType("bytea");

                    b.Property<string>("Token")
                        .IsRequired()
                        .HasColumnType("text");

                    b.Property<DateTime>("UpdatedAt")
                        .HasColumnType("timestamp with time zone");

                    b.HasKey("Id");

                    b.ToTable("Users");
                });
#pragma warning restore 612, 618
        }
    }
}
```

### SampleApp.API/Migrations/SampleAppContextModelSnapshot.cs
```cs
﻿// <auto-generated />
using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;
using SampleApp.API.Data;

#nullable disable

namespace SampleApp.API.Migrations
{
    [DbContext(typeof(SampleAppContext))]
    partial class SampleAppContextModelSnapshot : ModelSnapshot
    {
        protected override void BuildModel(ModelBuilder modelBuilder)
        {
#pragma warning disable 612, 618
            modelBuilder
                .HasAnnotation("ProductVersion", "9.0.0")
                .HasAnnotation("Relational:MaxIdentifierLength", 63);

            NpgsqlModelBuilderExtensions.UseIdentityByDefaultColumns(modelBuilder);

            modelBuilder.Entity("SampleApp.API.Entities.User", b =>
                {
                    b.Property<int>("Id")
                        .ValueGeneratedOnAdd()
                        .HasColumnType("integer");

                    NpgsqlPropertyBuilderExtensions.UseIdentityByDefaultColumn(b.Property<int>("Id"));

                    b.Property<DateTime>("CreatedAt")
                        .HasColumnType("timestamp with time zone");

                    b.Property<string>("Login")
                        .IsRequired()
                        .HasColumnType("text");

                    b.Property<string>("Name")
                        .IsRequired()
                        .HasColumnType("text");

                    b.Property<byte[]>("PasswordHash")
                        .IsRequired()
                        .HasColumnType("bytea");

                    b.Property<byte[]>("PasswordSalt")
                        .IsRequired()
                        .HasColumnType("bytea");

                    b.Property<string>("Token")
                        .IsRequired()
                        .HasColumnType("text");

                    b.Property<DateTime>("UpdatedAt")
                        .HasColumnType("timestamp with time zone");

                    b.HasKey("Id");

                    b.ToTable("Users");
                });
#pragma warning restore 612, 618
        }
    }
}
```

### SampleApp.API/Properties/launchSettings.json
```json
﻿{
  "$schema": "https://json.schemastore.org/launchsettings.json",
  "profiles": {
    "http": {
      "commandName": "Project",
      "dotnetRunMessages": true,
      "launchBrowser": false,
      "applicationUrl": "http://localhost:5197",
      "environmentVariables": {
        "ASPNETCORE_ENVIRONMENT": "Development"
      }
    },
    "https": {
      "commandName": "Project",
      "dotnetRunMessages": true,
      "launchBrowser": false,
      "applicationUrl": "https://localhost:5197;",
      "environmentVariables": {
        "ASPNETCORE_ENVIRONMENT": "Production"
      }
    }
  }
}
```

### SampleApp.API/Repositories/RoleMemoryRepository.cs
```cs
using SampleApp.API.Entities;
using SampleApp.API.Interfaces;

namespace SampleApp.API.Repositories;

public class RolesMemoryRepository : IRoleRepository
{
    public IList<Role> Roles { get; set; } = new List<Role>();

    public Role CreateRole(Role role)
    {
        Roles.Add(role);
        return role;
    }

    public bool DeleteRole(int id)
    {
        var result = FindRoleById(id);
        Roles.Remove(result);
        return true;
    }
 
    public Role EditRole(Role role, int id)
    {
        var result = FindRoleById(id);
        result.Name = role.Name;
        return result;
    }

    public Role FindRoleById(int id)
    {
        var result = Roles.Where(u => u.Id == id).FirstOrDefault();

        if (result == null)
        {
            throw new Exception($"Нет роли с id = {id}");
        }

        return result;
    }

    public List<Role> GetRoles()
    {
        return (List<Role>)Roles;
    }
}
```

### SampleApp.API/Repositories/UsersMemoryRepository.cs
```cs
using SampleApp.API.Entities;
using SampleApp.API.Interfaces;

namespace SampleApp.API.Repositories;

public class UsersMemoryRepository : IUserRepository
{
    public IList<User> Users { get; set; } = new List<User>();

    public User CreateUser(User user)
    {
        Users.Add(user);
        return user;
    }

    public bool DeleteUser(int id)
    {
        var result = FindUserById(id);
        Users.Remove(result);
        return true;
    }

    public User EditUser(User user, int id)
    {
        var result = FindUserById(id);
        result.Name = user.Name;
        return result;
    }

    public User FindUserById(int id)
    {
        var result = Users.Where(u => u.Id == id).FirstOrDefault();

        if (result == null)
        {
            throw new Exception($"Нет пользователя с id = {id}");
        }

        return result;
    }

    public User FindUserByLogin(string login)
    {
        throw new NotImplementedException();
    }

    public List<User> GetUsers()
    {
        return (List<User>)Users;
    }
}
```

### SampleApp.API/Repositories/UsersRepository.cs
```cs
using System;
using System.Collections.Generic;
using System.Data.SqlTypes;
using System.Linq;
using System.Threading.Tasks;
using SampleApp.API.Data;
using SampleApp.API.Entities;
using SampleApp.API.Interfaces;

namespace SampleApp.API.Repositories
{
    public class UsersRepository : IUserRepository
    {
        private readonly SampleAppContext _db;

        public UsersRepository(SampleAppContext db)
        {
            _db = db;
        }

        public User CreateUser(User user)
        {
            try
            {
                _db.Add(user);
                _db.SaveChanges();
                return user;
            }
            catch (SqlTypeException ex)
            {
                throw new SqlTypeException($"Ошибка SQL: {ex.Message}");
            }
            catch (Exception ex)
            {
                throw new Exception($"Ошибка: {ex.Message}");
            }
        }

        public bool DeleteUser(int id)
        {
            throw new NotImplementedException();
        }

        public User EditUser(User user, int id)
        {
            throw new NotImplementedException();
        }

        public User FindUserById(int id)
        {
            throw new NotImplementedException();
        }

        public User FindUserByLogin(string login)
        {
            var result = _db.Users.Where(u => u.Login == login).FirstOrDefault();

            if (result == null)
            {
                throw new Exception($"Нет пользователя с логином = {login}");
            }

            return result;
        }

        public List<User> GetUsers()
        {
            return _db.Users.ToList();
        }
    }
}
```

### SampleApp.API/Services/TokenService.cs
```cs
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;
using SampleApp.API.Interfaces;

namespace SampleApp.API.Services
{
    public class TokenService : ITokenService
    {
        private readonly SymmetricSecurityKey _key;

        public TokenService(IConfiguration config)
        {
            _key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(config["TokenPublicKey"]!));
        }

        public string CreateToken(string UserLogin)
        {
            var claims = new List<Claim> { new Claim(JwtRegisteredClaimNames.Name, UserLogin) };

            var creds = new SigningCredentials(_key, SecurityAlgorithms.HmacSha512Signature);

            var tokenDecriptor = new SecurityTokenDescriptor()
            {
                Subject = new ClaimsIdentity(claims),
                Expires = DateTime.UtcNow.AddDays(7),
                SigningCredentials = creds,
            };

            var tokenHandler = new JwtSecurityTokenHandler();
            var token = tokenHandler.CreateToken(tokenDecriptor);
            return tokenHandler.WriteToken(token);
        }
    }
}
```

### SampleApp.API/Validations/RoleValidator.cs
```cs

using FluentValidation;
using SampleApp.API.Entities;

namespace SampleApp.API.Validations;

public class RoleValidator : AbstractValidator<Role>
{
    public RoleValidator()
    {
        RuleFor(r => r.Name)
            .NotEmpty()
            .WithMessage("Название роли обязательно")
            .Length(2, 50)
            .WithMessage("Роль должна быть от 2 до 50 символов")
            .Must(StartsWithCapitalLetter)
            .WithMessage("Роль должна начинаться с заглавной буквы");

        RuleFor(r => r.Id).GreaterThan(0).WithMessage("ID должен быть положительным числом");
    }

    private bool StartsWithCapitalLetter(string name)
    {
        if (string.IsNullOrEmpty(name))
            return false;
        return char.IsUpper(name[0]);
    }
}
```

### SampleApp.API/Validations/UserValidator.cs
```cs
using FluentValidation;
using SampleApp.API.Entities;

namespace SampleApp.API.Validations;

public class UserValidator : AbstractValidator<User>
{
    public UserValidator()
    {
        RuleFor(u => u.Login)
            .NotEmpty()
            .WithMessage("Логин обязателен")
            .Length(2, 50)
            .WithMessage("Логин должен быть от 2 до 50 символов")
            .Must(StartsWithCapitalLetter)
            .WithMessage("Логин должен начинаться с заглавной буквы");
    }

    private bool StartsWithCapitalLetter(string Login)
    {
        if (string.IsNullOrEmpty(Login))
            return false;
        return char.IsUpper(Login[0]);
    }
}
```
