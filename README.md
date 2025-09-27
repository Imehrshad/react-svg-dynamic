# react-svg-dynamic

**A React component to dynamically set `fill` and `stroke` for external SVG files with built-in loading states.**  

Easily use any SVG file and override its colors dynamically at runtime in React applications with automatic loading indicators.

---

## Features

- Load external SVG files via `src` prop.
- Dynamically change `fill` and `stroke`.
- Automatically replaces any hardcoded `fill` in SVG paths (except `currentColor`).
- Built-in loading state with customizable spinner.
- Set custom `width`, `height`, and `className` for the SVG.
- Fully typed for TypeScript.
- Works with React 18+.

---

## Installation

```bash
npm install react-svg-dynamic
# or
yarn add react-svg-dynamic
```

> **Peer dependencies:** React and React DOM must be installed in your project:

```bash
npm install react react-dom
```

---

## Usage

### Basic Usage

```tsx
import React from "react";
import { DynamicSvg } from "react-svg-dynamic";

export default function App() {
  return (
    <div>
      <DynamicSvg
        src="/icons/logOut.svg"
        width={24}
        height={24}
        fill="#FF0000"
        stroke="#000000"
      />
    </div>
  );
}
```

### With Loading States

```tsx
import React from "react";
import { DynamicSvg } from "react-svg-dynamic";

export default function App() {
  return (
    <div>
      {/* Uses built-in spinner while loading */}
      <DynamicSvg src="/icons/logOut.svg" />
      
      {/* Custom loading indicator */}
      <DynamicSvg 
        src="/icons/logOut.svg" 
        loading={<div>Loading icon...</div>}
      />
      
      {/* Custom spinner */}
      <DynamicSvg 
        src="/icons/logOut.svg" 
        loading={<Spinner size={32} />}
      />
    </div>
  );
}
```

### Props

| Prop   | Type                     | Default         | Description                                      |
|--------|--------------------------|----------------|-------------------------------------------------|
| `src`  | `string`                 | required       | Path to the SVG file.                           |
| `fill` | `string`                 | `"currentColor"` | Fill color to override internal SVG fills.     |
| `stroke` | `string`               | `undefined`    | Stroke color to override internal SVG strokes. |
| `width` | `number`               | `undefined`    | Width of the SVG element.                       |
| `height` | `number`              | `undefined`    | Height of the SVG element.                      |
| `className` | `string`            | `undefined`    | CSS class name for the SVG element.             |
| `loading` | `React.ReactNode`    | `<Spinner />`  | Custom loading indicator (defaults to built-in spinner). |
| ...other | `React.HTMLAttributes<HTMLSpanElement>` | | Any additional props (`style`, etc.). |

---

## Examples

### With CSS Classes

```tsx
<DynamicSvg
  src="/icons/logOut.svg"
  className="text-red-500 w-6 h-6"
/>
```

- If your SVG uses `currentColor`, it will inherit the CSS `color`.

### With Custom Dimensions

```tsx
<DynamicSvg
  src="/icons/logOut.svg"
  width={32}
  height={32}
  fill="blue"
  className="hover:opacity-80 transition-opacity"
/>
```

### Using the Spinner Component

```tsx
import { DynamicSvg, Spinner } from "react-svg-dynamic";

// Use Spinner independently
<Spinner size={20} className="text-blue-500" />

// Or as a custom loading indicator
<DynamicSvg 
  src="/icons/logOut.svg" 
  loading={<Spinner size={16} />}
/>
```

---

## Notes

- Works in client-side React applications.
- Fetches the SVG at runtime, so make sure paths are correct and accessible.
- For performance, consider caching frequently used SVGs.
- The built-in spinner uses CSS animations and gray colors for a clean, minimal look.
- Loading state automatically handles network delays and errors.

---

## License

MIT