import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const uiDir = path.resolve(
  process.env.AUTHORITY_UI_DIR || path.join(rootDir, "..", "authority-ui")
);
const uiBuildDir = path.join(uiDir, "build");
const webviewDir = path.join(rootDir, "dist", "webview");

const runGit = (args, cwd) => {
  try {
    return execFileSync("git", args, {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
};

const findUp = (startDir, fileName) => {
  let dir = startDir;
  while (true) {
    if (fs.existsSync(path.join(dir, fileName))) return dir;
    const parent = path.dirname(dir);
    if (parent === dir) return "";
    dir = parent;
  }
};

const detectPackageManager = () => {
  // In a pnpm workspace the lockfile lives at the root, not inside the package.
  const isPnpm =
    fs.existsSync(path.join(uiDir, "pnpm-lock.yaml")) ||
    Boolean(findUp(uiDir, "pnpm-workspace.yaml"));
  const candidates = isPnpm
    ? ["pnpm", "npm"]
    : fs.existsSync(path.join(uiDir, "yarn.lock"))
      ? ["yarn", "npm"]
      : ["npm"];

  for (const pm of candidates) {
    const check = spawnSync(`${pm} --version`, { stdio: "ignore", shell: true });
    if (check.status === 0) {
      return pm;
    }
  }
  throw new Error(`No supported package manager found for ${uiDir}`);
};

const main = () => {
  if (process.env.SKIP_WEBVIEW_SYNC === "1") {
    console.log("[sync-webview] skipped (SKIP_WEBVIEW_SYNC=1)");
    return;
  }
  if (!fs.existsSync(path.join(uiDir, "package.json"))) {
    throw new Error(
      `authority-ui not found at ${uiDir}. Set AUTHORITY_UI_DIR to its path.`
    );
  }

  const uiPkg = JSON.parse(fs.readFileSync(path.join(uiDir, "package.json"), "utf8"));
  const extPkg = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
  const pm = detectPackageManager();

  console.log(
    `[sync-webview] Building ${uiPkg.name}@${uiPkg.version} in ${uiDir} (${pm} build)...`
  );
  const build = spawnSync(`${pm} run build`, { cwd: uiDir, stdio: "inherit", shell: true });
  if (build.status !== 0) {
    throw new Error(`authority-ui build failed with exit code ${build.status}`);
  }

  const indexHtml = path.join(uiBuildDir, "index.html");
  if (!fs.existsSync(indexHtml)) {
    throw new Error(`Build output missing: ${indexHtml}`);
  }

  fs.rmSync(webviewDir, { recursive: true, force: true });
  fs.cpSync(uiBuildDir, webviewDir, { recursive: true });

  // authority-ui 的 CRA 模板里仍可能残留 %PUBLIC_URL%，webview 下应指向当前目录
  const indexFile = path.join(webviewDir, "index.html");
  const html = fs.readFileSync(indexFile, "utf8");
  if (html.includes("%PUBLIC_URL%")) {
    fs.writeFileSync(indexFile, html.replaceAll("%PUBLIC_URL%", "."), "utf8");
  }

  const manifest = {
    source: uiPkg.name || "authority-ui",
    uiVersion: uiPkg.version || "unknown",
    uiCommit: runGit(["rev-parse", "--short", "HEAD"], uiDir) || "unknown",
    uiDirty: runGit(["status", "--porcelain"], uiDir).length > 0,
    extensionVersion: extPkg.version,
    syncedAt: new Date().toISOString(),
  };
  fs.writeFileSync(
    path.join(webviewDir, "webview-version.json"),
    JSON.stringify(manifest, null, 2) + "\n",
    "utf8"
  );
  console.log(`[sync-webview] Synced to ${webviewDir}`);
  console.log(
    `[sync-webview] ${manifest.source}@${manifest.uiVersion} (${manifest.uiCommit}${
      manifest.uiDirty ? ", dirty" : ""
    }) -> authority-tools@${manifest.extensionVersion}`
  );
};

main();
