import type { NextConfig } from "next";

// Gera HTML estático em out/. Para publicar numa subpasta: BASE_PATH=/coxa npm run build
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.BASE_PATH || "",
};

export default config;
