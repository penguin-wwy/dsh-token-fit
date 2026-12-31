import { build, context } from 'esbuild';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const pkg = JSON.parse(readFileSync(resolve(rootDir, 'package.json'), 'utf8'));
const isWatch = process.argv.includes('--watch');

const CLIENT_EXTERNALS = [
  'react',
  'react/jsx-runtime',
  'react-dom',
  'react-dom/client',
  '@deepseek-ai/*',
];

const HOST_EXTERNALS = [
  '@deepseek-ai/*',
  'node:*',
];

/**
 * Wraps a compiled CJS bundle into DeepSeek Harness's lazy browser module loader contract:
 * `window.__ModuleLoader__.load({ id, factory })`, with CommonJS fallback for tests.
 */
function wrapForDshModuleLoader(packageId, cjsCode) {
  return [
    `/* ${packageId} v${pkg.version} — DeepSeek Harness Web Client Bundle */`,
    `(function () {`,
    `  var factory = function (require) {`,
    `    var module = { exports: {} };`,
    `    var exports = module.exports;`,
    cjsCode,
    `    return module.exports;`,
    `  };`,
    `  if (typeof window !== 'undefined' && window.__ModuleLoader__ && typeof window.__ModuleLoader__.load === 'function') {`,
    `    window.__ModuleLoader__.load({ id: ${JSON.stringify(packageId)}, factory: factory });`,
    `  } else if (typeof module !== 'undefined' && module.exports) {`,
    `    module.exports = factory(typeof require === 'function' ? require : function () { return {}; });`,
    `  }`,
    `})();`,
    ``,
  ].join('\n');
}

const dshClientWrapperPlugin = {
  name: 'dsh-module-loader-wrapper',
  setup(buildApi) {
    buildApi.onEnd((result) => {
      if (result.errors.length > 0) return;
      const outPath = resolve(rootDir, 'dist/client.js');
      const raw = readFileSync(outPath, 'utf8');
      if (!raw.includes('window.__ModuleLoader__')) {
        writeFileSync(outPath, wrapForDshModuleLoader(pkg.name, raw), 'utf8');
      }
      console.log(`[build] dist/client.js ready (${pkg.name}@${pkg.version})`);
    });
  },
};

const hostOptions = {
  entryPoints: [resolve(rootDir, 'src/index.ts')],
  outfile: resolve(rootDir, 'dist/index.js'),
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  sourcemap: true,
  external: HOST_EXTERNALS,
  define: {
    __DSH_TOKEN_FIT_VERSION__: JSON.stringify(pkg.version),
  },
};

const clientOptions = {
  entryPoints: [resolve(rootDir, 'src/client/index.tsx')],
  outfile: resolve(rootDir, 'dist/client.js'),
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: ['es2022', 'chrome110', 'safari16'],
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  sourcemap: false,
  minify: false,
  external: CLIENT_EXTERNALS,
  define: {
    __DSH_TOKEN_FIT_VERSION__: JSON.stringify(pkg.version),
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  plugins: [dshClientWrapperPlugin],
};

mkdirSync(resolve(rootDir, 'dist'), { recursive: true });

if (isWatch) {
  const [hostCtx, clientCtx] = await Promise.all([
    context(hostOptions),
    context(clientOptions),
  ]);
  await Promise.all([hostCtx.watch(), clientCtx.watch()]);
  console.log('[build] Watching src/ for changes...');
} else {
  await Promise.all([build(hostOptions), build(clientOptions)]);
  console.log(`[build] dist/index.js ready (${pkg.name}@${pkg.version})`);
}
