# Development Conventions

This document defines the coding conventions and organizational rules to be followed when developing the application.

These rules apply to the entire codebase, including the creation of new files, modifications, and refactoring of existing code.

## 0. JavaScript File Extension and Imports

- When JSX is used anywhere in the project, all JavaScript source files must use the `.jsx` extension, including files that do not contain JSX.
- Omit the `.js` or `.jsx` extension from relative imports and re-exports of JavaScript source modules whenever the build tool can resolve the path without it (for example, `import { COLORS } from '../resources/constants';`).
- Keep explicit extensions for files that cannot be resolved without them, such as assets.

## 1. Component and Function Declarations

- All React components must be declared as constant arrow functions (`const Component = () => {}`).
- All functions must also be declared as constant arrow functions (`const functionName = () => {}`).
- Do not use traditional function declarations (`function Component() {}` or `function functionName() {}`).

## 2. Conditional Statements

- Every `if` statement must use braces around its body, even when it contains only one statement.
- Apply the same brace style to `else` and `else if` blocks.

## 3. Component Organization

- Each React component must have its own dedicated file.
- The file name must match the component name.
- All components must be stored in a `components` directory.

## 4. Directory Structure

The source code must be organized around the following directories:

- `components/`: Contains React components, each in its own file.
- `utils/`: Contains reusable utility functions.
- `resources/`: Contains global constants and static application resources.

### 4.1. utils Directory

- All reusable utility functions must be stored in this directory.
- Each utility function must be defined in its own dedicated file. Do not define multiple utility functions in the same file.
- The file name must match the utility function name (for example, `formatDate.js` for `formatDate`).
- An `index.js` file must serve as the central entry point for exporting utility functions.
- The `index.js` file must only re-export utility functions from their dedicated files; it must not contain utility function implementations.
- Utility functions must be accessible through this entry point.

### 4.2. resources Directory

- A `constants.js` file must be created by default.
- This file centralizes constants used by components and utility functions.
- This directory may also contain static resources required by the application, such as images, audio files, and other media assets.

## 5. Prettier Configuration

A `.prettierrc` file must be present at the project root with the following configuration:

```json
{
  "arrowParens": "always",
  "bracketSameLine": false,
  "singleQuote": true,
  "jsxSingleQuote": false,
  "trailingComma": "all",
  "bracketSpacing": true,
  "printWidth": 100,
  "semi": true,
  "tabWidth": 2,
  "useTabs": false
}
```

This configuration must be applied consistently throughout the entire codebase.

## 6. Compliance with Conventions

- All new features must follow these conventions.
- Any modifications to existing code must preserve and, when necessary, restore consistency with these conventions.
- All refactoring must comply with this organizational structure.
- Do not introduce conflicting conventions without explicit justification.
