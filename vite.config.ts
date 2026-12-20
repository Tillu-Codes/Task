import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // Large media in /assets can be held open by other apps, which makes the
      // Windows file watcher throw EBUSY. Vite doesn't need to watch these.
      ignored: ["**/assets/videos/**", "**/*.mp4", "**/*.webm", "**/*.mov"],
    },
  },
});
