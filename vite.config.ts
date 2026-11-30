import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  // Force Nitro to run so it generates the Cloudflare build output
  nitro: true, 
  tanstackStart: {
    // Keep your existing server entry configuration
    server: { entry: "server" },
  },
});