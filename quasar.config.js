// Configuration for your app
// https://v2.quasar.dev/quasar-cli-vite/quasar-config-file

import { defineConfig } from '#q-app'
import { fileURLToPath } from 'node:url'
import * as dotenv from 'dotenv'

dotenv.config()

export default defineConfig((ctx) => {
  return {
    // https://v2.quasar.dev/quasar-cli-vite/prefetch-feature
    // preFetch: true,

    // app boot file (/src/boot)
    // --> boot files are part of "main.js"
    // https://v2.quasar.dev/quasar-cli-vite/boot-files
    boot: [
        'axios',
    ...(ctx.mode.capacitor ? ['capacitor-ui'] : [])
    ],

    // https://v2.quasar.dev/quasar-cli-vite/quasar-config-file#css
    css: [
      'app.scss'
    ],

    // https://github.com/quasarframework/quasar/tree/dev/extras
    extras: [
      // 'ionicons-v4',
      'mdi-v7',
      // 'fontawesome-v6',
      // 'eva-icons',
      // 'themify',
      // 'line-awesome',
      // 'roboto-font-latin-ext', // this or either 'roboto-font', NEVER both!

      'roboto-font', // optional, you are not bound to it
      'material-icons', // optional, you are not bound to it
    ],
    capacitor: {
      hideSplashscreen: true,

      /**
       * Preparation params with which the Capacitor CLI is called
       *
       * @default [ 'sync', ctx.targetName ]
       */
      capacitorCliPreparationParams: ['sync', ctx.targetName],

      /** If not present, will look for `package.json > name` */
      appName: ctx.appName,
      /** If not present, will look for `package.json > version` */
      version: ctx.version,
      /** If not present, will look for `package.json > description` */
      description: ctx.description,
    },
    electron: {
      // Lista de scripts preload en /src-electron/ (sin la extensión .js)
      preloadScripts: [ 'electron-preload' ],

      // Puerto de depuración en modo desarrollo
      inspectPort: 5858,

      // 'packager' genera una carpeta portable lista para ejecutar (.exe)
      // 'builder' genera un instalador de Windows (.exe)
      bundler: 'builder',

      packager: {
        // Opciones adicionales de electron-packager si las necesitas
      },

      builder: {
        appId: 'app.rylovtech.divisaxpress',
        productName: 'DivisaXpress',
        win: {
          target: 'nsis',
          icon: 'src-electron/icons/icon.ico' // Asegúrate de tener un .ico aquí (256x256)
        },
        nsis: {
          oneClick: false,
          allowToChangeInstallationDirectory: true,
          createDesktopShortcut: true,
          createStartMenuShortcut: true,
          shortcutName: 'DivisaXpress'
        }
      }
    },
    // Full list of options: https://v2.quasar.dev/quasar-cli-vite/quasar-config-file#build
    build: {
      target: {
        browser: [ 'es2022', 'firefox115', 'chrome115', 'safari14' ],
        node: 'node20'
      },

      vueRouterMode: 'hash', // available values: 'hash', 'history'
      // vueRouterBase,
      // vueDevtools,
      // vueOptionsAPI: false,

      // rebuildCache: true, // rebuilds Vite/linter/etc cache on startup

      // publicPath: '/',
      // analyze: true,
     // ELIMINA ESTO POR COMPLETO DE TU quasar.config.js:
  // env: {
  //   SUPABASE_KEY: import.meta.env.VITE_SUPABASE_KEY,
  //   SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
  // },
      // rawDefine: {}
      // ignorePublicFolder: true,
      // minify: false,
      // polyfillModulePreload: true,
      // distDir

      /*extendViteConf(viteConf) {
        if (ctx.mode.electron) {
          // do something with viteConf
          // or return an object to deeply merge with current viteConf
        }
      },**/
      // viteVuePluginOptions: {},
      alias: {
            src: ctx.appPaths.srcDir,
            app: ctx.appPaths.appDir,
            components: ctx.appPaths.resolve.src('components'),
            layouts: ctx.appPaths.resolve.src('layouts'),
            pages: ctx.appPaths.resolve.src('pages'),
            assets: ctx.appPaths.resolve.src('assets'),
            boot: ctx.appPaths.resolve.src('boot'),
            stores: ctx.appPaths.resolve.src('stores')
          },

      vitePlugins: [
        ['vite-plugin-checker', {
          eslint: {
            lintCommand: 'eslint -c ./eslint.config.js "./src*/**/*.{js,mjs,cjs,vue}"',
            useFlatConfig: true
          }
        }, { server: false }]
      ]
    },

    // Full list of options: https://v2.quasar.dev/quasar-cli-vite/quasar-config-file#devserver
    devServer: {
      // https: true,
      open: true // opens browser window automatically
    },

    // https://v2.quasar.dev/quasar-cli-vite/quasar-config-file#framework
    framework: {
      config: {
        Loading:[],
        capacitor: {
          iosStatusBarPadding: false // add the dynamic top padding on iOS mobile devices
        }
      },

      // iconSet: 'material-icons', // Quasar icon set
      // lang: 'en-US', // Quasar language pack

      // For special cases outside of where the auto-import strategy can have an impact
      // (like functional components as one of the examples),
      // you can manually specify Quasar components/directives to be available everywhere:
      //
      // components: [],
      // directives: [],

      // Quasar plugins
      plugins: [
        'Loading','Notify'
      ]
    },

    // animations: 'all', // --- includes all animations
    // https://v2.quasar.dev/options/animations
    animations: [],

    // https://v2.quasar.dev/quasar-cli-vite/quasar-config-file#sourcefiles
    sourceFiles: {
    //   rootComponent: 'src/App.vue',
    //   router: 'src/router/index',
    //   store: 'src/store/index',
    //   pwaRegisterServiceWorker: 'src-pwa/register-service-worker',
    //   pwaServiceWorker: 'src-pwa/custom-service-worker',
    //   pwaManifestFile: 'src-pwa/manifest.json',
    electronMain: 'src-electron/electron-main',
    electronPreload: 'src-electron/electron-preload',

    //   bexManifestFile: 'src-bex/manifest.json
    },

    // https://v2.quasar.dev/quasar-cli-vite/developing-ssr/configuring-ssr
    ssr: {
      prodPort: 3000, // The default port that the production server should use
                      // (gets superseded if process.env.PORT is specified at runtime)

      middlewares: [
        'render' // keep this as last one
      ],

      // extendPackageJson (json) {},
      // extendSSRWebserverConf (esbuildConf) {},

      // manualStoreSerialization: true,
      // manualStoreSsrContextInjection: true,
      // manualStoreHydration: true,
      // manualPostHydrationTrigger: true,

      pwa: false
      // pwaOfflineHtmlFilename: 'offline.html', // do NOT use index.html as name!

      // pwaExtendGenerateSWOptions (cfg) {},
      // pwaExtendInjectManifestOptions (cfg) {}
    },

    // https://v2.quasar.dev/quasar-cli-vite/developing-pwa/configuring-pwa
    pwa: {
      workboxMode: 'GenerateSW' // 'GenerateSW' or 'InjectManifest'
      // swFilename: 'sw.js',
      // manifestFilename: 'manifest.json',
      // extendManifestJson (json) {},
      // useCredentialsForManifestTag: true,
      // injectPwaMetaTags: false,
      // extendPWACustomSWConf (esbuildConf) {},
      // extendGenerateSWOptions (cfg) {},
      // extendInjectManifestOptions (cfg) {}
    },

    // Full list of options: https://v2.quasar.dev/quasar-cli-vite/developing-browser-extensions/configuring-bex
    bex: {
      // extendBexScriptsConf (esbuildConf) {},
      // extendBexManifestJson (json) {},

      /**
       * The list of extra scripts (js/ts) not in your bex manifest that you want to
       * compile and use in your browser extension. Maybe dynamic use them?
       *
       * Each entry in the list should be a relative filename to /src-bex/
       *
       * @example [ 'my-script.ts', 'sub-folder/my-other-script.js' ]
       */
      extraScripts: []
    }
  }
})
