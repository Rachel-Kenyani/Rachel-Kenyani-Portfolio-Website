export function pageAssets(manifest, module) {
  if (!manifest[module]) {
    throw new Error(`prerender: ${module} is not in the build`);
  }
  const scripts = new Set();
  const styles = new Set();
  const collect = (key) => {
    const chunk = manifest[key];
    if (chunk.isEntry || scripts.has(chunk.file)) return;
    chunk.imports?.forEach(collect);
    chunk.css?.forEach((file) => styles.add(file));
    scripts.add(chunk.file);
  };
  collect(module);
  return [
    ...[...styles].map((file) => `  <link rel="stylesheet" crossorigin href="/${file}">\n`),
    ...[...scripts].map((file) => `  <link rel="modulepreload" crossorigin href="/${file}">\n`),
  ].join("");
}
