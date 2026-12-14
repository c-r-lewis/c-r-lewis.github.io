// @ts-check
import { defineConfig } from "astro/config";

// GitHub Pages:
// - repo named "c-r-lewis.github.io"  -> leave BASE as "/"
// - any other repo name, e.g. "portfolio" -> set BASE to "/portfolio"
const BASE = "/";

export default defineConfig({
  site: "https://c-r-lewis.github.io",
  base: BASE,
});
