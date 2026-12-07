import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

function disableViteWsClient(): Plugin {
  return {
    name: "disable-vite-ws-client",
    apply: "serve",
    enforce: "post",
    transform(code, id) {
      if (id.includes("vite/dist/client/client.mjs")) {
        return code.replace(
          "transport.connect(createHMRHandler(handleMessage));",
          "/* HMR/WebSocket disabled */",
        );
      }
      return null;
    },
  };
}

export default defineConfig({
  plugins: [tsconfigPaths(), tailwindcss(), react(), disableViteWsClient()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts: true,
    hmr: false,
    ws: false,
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
