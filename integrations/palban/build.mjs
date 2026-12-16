import { build } from "esbuild";
import { copyFile, mkdir } from "node:fs/promises";
await mkdir("public/fonts", { recursive: true });
for (const [font, weight] of [
  ["black-han-sans", 400],
  ["nanum-myeongjo", 800],
]) {
  const path = "node_modules/@fontsource/" + font;
  await copyFile(
    `${path}/files/${font}-korean-${weight}-normal.woff2`,
    `public/fonts/${font}.woff2`,
  );
  await copyFile(path + "/LICENSE", `public/fonts/${font}-OFL.txt`);
}
await copyFile("node_modules/three/LICENSE", "public/THREE-LICENSE.txt");
await build({
  entryPoints: ["src/main.js", "src/scene.js"],
  bundle: true,
  minify: true,
  format: "esm",
  outdir: "public",
  target: "es2020",
  legalComments: "inline",
});
