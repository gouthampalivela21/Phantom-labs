import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function collectionPhotos() {
  const id = "virtual:collection-photos";
  const folders = ["couple", "kids", "man", "shop"];
  const directories = folders.map(folder => resolve("public/assets", folder));
  return {
    name: "collection-photos",
    resolveId(source) {
      if (source === id) return "\0" + id;
    },
    load(source) {
      if (source !== "\0" + id) return;
      const files = folders.map((folder, index) => [
        folder, readdirSync(directories[index]).filter(name => name.endsWith(".jpg")),
      ]);
      return "export default " + JSON.stringify(Object.fromEntries(files));
    },
    configureServer(server) {
      const refresh = file => {
        if (!file.endsWith(".jpg") || !directories.some(dir => file.startsWith(dir + "/"))) return;
        const module = server.moduleGraph.getModuleById("\0" + id);
        if (module) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("add", refresh).on("unlink", refresh);
    },
  };
}

export default defineConfig({
  plugins: [react(), collectionPhotos()],
});
