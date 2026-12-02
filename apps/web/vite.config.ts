import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const proxy = { "/api": { target: process.env.DEV_API_ORIGIN ?? "http://localhost:3000", ws: true } };
const gitBranch = (() => {
  try {
    return execFileSync("/usr/bin/git", ["branch", "--show-current"], { encoding: "utf8" }).trim() || "detached";
  } catch {
    return "detached";
  }
})();

const envDir = fileURLToPath(new URL(".", import.meta.url));
const presentationDir = new URL("../../presentation/", import.meta.url);

const publishPresentation: Plugin = {
  name: "learnslop-presentation",
  apply: "build",
  generateBundle() {
    const html = readFileSync(new URL("index.html", presentationDir), "utf8");
    const assets = new Set(
      Array.from(html.matchAll(/(?:src|data-motion-src)="(assets\/[^"]+)"/g), ([, path]) => path),
    );
    this.emitFile({
      type: "asset",
      fileName: "presentation/index.html",
      source: html.replace("<head>", '<head>\n<base href="/presentation/">'),
    });
    for (const path of ["deck.js", ...assets]) {
      this.emitFile({
        type: "asset",
        fileName: `presentation/${path}`,
        source: readFileSync(new URL(path, presentationDir)),
      });
    }
  },
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, envDir, ["POSTHOG_PROJECT_TOKEN", "POSTHOG_HOST"]);
  return {
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    define: {
      __LEARNQUEST_GIT_BRANCH__: JSON.stringify(gitBranch),
      __POSTHOG_PROJECT_TOKEN__: JSON.stringify(env.POSTHOG_PROJECT_TOKEN ?? ""),
      __POSTHOG_HOST__: JSON.stringify(env.POSTHOG_HOST ?? ""),
    },
    plugins: [react(), tailwindcss(), publishPresentation],
    server: { proxy },
    preview: { proxy },
  };
});
