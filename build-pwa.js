const fs = require("node:fs");
const { createHash } = require("node:crypto");
process.chdir("dist-web");
const html = fs.readFileSync("index.html", "utf8")
  .replace('lang="en"', 'lang="sv"')
  .replace("</head>", `  <link rel="manifest" href="./manifest.webmanifest">
    <link rel="icon" href="./icon-192.png">
    <link rel="apple-touch-icon" href="./quiz-180.png">
    <meta name="theme-color" content="#191634">
    <script>
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("./sw.js").catch(console.error);
      }
    </script>
  </head>`);
fs.writeFileSync("index.html", html);

// Include Expo's hashed bundles and images, but never cache external requests.
const files = fs.readdirSync(".", {recursive: true})
  .filter(file => /\.(html|webmanifest|png|js|css)$/.test(file) && file !== "sw.js")
  .map(file => file.replaceAll("\\", "/")).sort();
const hash = createHash("sha256");
for (const file of files) hash.update(file).update(fs.readFileSync(file));
const worker = fs.readFileSync("../offline-worker.js", "utf8");
fs.writeFileSync("sw.js",
  `const version = "${hash.update(worker).digest("hex")}";\n` +
  `const files = ${JSON.stringify(files)};\n` + worker);
