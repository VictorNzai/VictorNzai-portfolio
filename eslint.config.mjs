import coreWebVitals from "eslint-config-next/core-web-vitals";

// Next 16 removed `next lint`; ESLint runs directly with this flat config.
const eslintConfig = [
  ...coreWebVitals,
  { ignores: [".next/**", "node_modules/**", "public/**"] },
];

export default eslintConfig;
