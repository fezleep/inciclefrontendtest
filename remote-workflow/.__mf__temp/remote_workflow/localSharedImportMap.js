
// Windows temporarily needs this file, https://github.com/module-federation/vite/issues/68

    import {loadShare} from "@module-federation/runtime";
    const importMap = {
      
        "@hookform/resolvers": async () => {
          let pkg = await import("__mf__virtual/__mfe_internal__remote_workflow__prebuild___mf_0_hookform_mf_1_resolvers__prebuild__.js");
            return pkg;
        }
      ,
        "react": async () => {
          let pkg = await import("__mf__virtual/__mfe_internal__remote_workflow__prebuild__react__prebuild__.js");
            return pkg;
        }
      ,
        "react-dom": async () => {
          let pkg = await import("__mf__virtual/__mfe_internal__remote_workflow__prebuild__react_mf_2_dom__prebuild__.js");
            return pkg;
        }
      ,
        "react-dom/client": async () => {
          let pkg = await import("__mf__virtual/__mfe_internal__remote_workflow__prebuild__react_mf_2_dom_mf_1_client__prebuild__.js");
            return pkg;
        }
      ,
        "react-hook-form": async () => {
          let pkg = await import("__mf__virtual/__mfe_internal__remote_workflow__prebuild__react_mf_2_hook_mf_2_form__prebuild__.js");
            return pkg;
        }
      ,
        "react-router-dom": async () => {
          let pkg = await import("__mf__virtual/__mfe_internal__remote_workflow__prebuild__react_mf_2_router_mf_2_dom__prebuild__.js");
            return pkg;
        }
      ,
        "react-window": async () => {
          let pkg = await import("__mf__virtual/__mfe_internal__remote_workflow__prebuild__react_mf_2_window__prebuild__.js");
            return pkg;
        }
      ,
        "react/jsx-dev-runtime": async () => {
          let pkg = await import("__mf__virtual/__mfe_internal__remote_workflow__prebuild__react_mf_1_jsx_mf_2_dev_mf_2_runtime__prebuild__.js");
            return pkg;
        }
      ,
        "zod": async () => {
          let pkg = await import("__mf__virtual/__mfe_internal__remote_workflow__prebuild__zod__prebuild__.js");
            return pkg;
        }
      
    }
      const usedShared = {
      
          "@hookform/resolvers": {
            name: "@hookform/resolvers",
            version: "5.2.2",
            scope: ["default"],
            loaded: false,
            from: "__mfe_internal__remote_workflow",
            async get () {
              if (false) {
                throw new Error(`[Module Federation] Shared module '${"@hookform/resolvers"}' must be provided by host`);
              }
              usedShared["@hookform/resolvers"].loaded = true
              const {"@hookform/resolvers": pkgDynamicImport} = importMap
              const res = await pkgDynamicImport()
              const exportModule = false && "@hookform/resolvers" === "react"
                ? (res?.default ?? res)
                : {...res}
              // All npm packages pre-built by vite will be converted to esm
              Object.defineProperty(exportModule, "__esModule", {
                value: true,
                enumerable: false
              })
              return function () {
                return exportModule
              }
            },
            shareConfig: {
              singleton: true,
              requiredVersion: "^5.2.2",
              
            }
          }
        ,
          "react": {
            name: "react",
            version: "18.2.0",
            scope: ["default"],
            loaded: false,
            from: "__mfe_internal__remote_workflow",
            async get () {
              if (false) {
                throw new Error(`[Module Federation] Shared module '${"react"}' must be provided by host`);
              }
              usedShared["react"].loaded = true
              const {"react": pkgDynamicImport} = importMap
              const res = await pkgDynamicImport()
              const exportModule = false && "react" === "react"
                ? (res?.default ?? res)
                : {...res}
              // All npm packages pre-built by vite will be converted to esm
              Object.defineProperty(exportModule, "__esModule", {
                value: true,
                enumerable: false
              })
              return function () {
                return exportModule
              }
            },
            shareConfig: {
              singleton: true,
              requiredVersion: "^18.2.0",
              
            }
          }
        ,
          "react-dom": {
            name: "react-dom",
            version: "18.2.0",
            scope: ["default"],
            loaded: false,
            from: "__mfe_internal__remote_workflow",
            async get () {
              if (false) {
                throw new Error(`[Module Federation] Shared module '${"react-dom"}' must be provided by host`);
              }
              usedShared["react-dom"].loaded = true
              const {"react-dom": pkgDynamicImport} = importMap
              const res = await pkgDynamicImport()
              const exportModule = false && "react-dom" === "react"
                ? (res?.default ?? res)
                : {...res}
              // All npm packages pre-built by vite will be converted to esm
              Object.defineProperty(exportModule, "__esModule", {
                value: true,
                enumerable: false
              })
              return function () {
                return exportModule
              }
            },
            shareConfig: {
              singleton: true,
              requiredVersion: "^18.2.0",
              
            }
          }
        ,
          "react-dom/client": {
            name: "react-dom/client",
            version: "18.2.0",
            scope: ["default"],
            loaded: false,
            from: "__mfe_internal__remote_workflow",
            async get () {
              if (false) {
                throw new Error(`[Module Federation] Shared module '${"react-dom/client"}' must be provided by host`);
              }
              usedShared["react-dom/client"].loaded = true
              const {"react-dom/client": pkgDynamicImport} = importMap
              const res = await pkgDynamicImport()
              const exportModule = false && "react-dom/client" === "react"
                ? (res?.default ?? res)
                : {...res}
              // All npm packages pre-built by vite will be converted to esm
              Object.defineProperty(exportModule, "__esModule", {
                value: true,
                enumerable: false
              })
              return function () {
                return exportModule
              }
            },
            shareConfig: {
              singleton: true,
              requiredVersion: "^18.2.0",
              
            }
          }
        ,
          "react-hook-form": {
            name: "react-hook-form",
            version: "7.74.0",
            scope: ["default"],
            loaded: false,
            from: "__mfe_internal__remote_workflow",
            async get () {
              if (false) {
                throw new Error(`[Module Federation] Shared module '${"react-hook-form"}' must be provided by host`);
              }
              usedShared["react-hook-form"].loaded = true
              const {"react-hook-form": pkgDynamicImport} = importMap
              const res = await pkgDynamicImport()
              const exportModule = false && "react-hook-form" === "react"
                ? (res?.default ?? res)
                : {...res}
              // All npm packages pre-built by vite will be converted to esm
              Object.defineProperty(exportModule, "__esModule", {
                value: true,
                enumerable: false
              })
              return function () {
                return exportModule
              }
            },
            shareConfig: {
              singleton: true,
              requiredVersion: "^7.74.0",
              
            }
          }
        ,
          "react-router-dom": {
            name: "react-router-dom",
            version: "6.22.3",
            scope: ["default"],
            loaded: false,
            from: "__mfe_internal__remote_workflow",
            async get () {
              if (false) {
                throw new Error(`[Module Federation] Shared module '${"react-router-dom"}' must be provided by host`);
              }
              usedShared["react-router-dom"].loaded = true
              const {"react-router-dom": pkgDynamicImport} = importMap
              const res = await pkgDynamicImport()
              const exportModule = false && "react-router-dom" === "react"
                ? (res?.default ?? res)
                : {...res}
              // All npm packages pre-built by vite will be converted to esm
              Object.defineProperty(exportModule, "__esModule", {
                value: true,
                enumerable: false
              })
              return function () {
                return exportModule
              }
            },
            shareConfig: {
              singleton: true,
              requiredVersion: "^6.22.3",
              
            }
          }
        ,
          "react-window": {
            name: "react-window",
            version: "1.8.10",
            scope: ["default"],
            loaded: false,
            from: "__mfe_internal__remote_workflow",
            async get () {
              if (false) {
                throw new Error(`[Module Federation] Shared module '${"react-window"}' must be provided by host`);
              }
              usedShared["react-window"].loaded = true
              const {"react-window": pkgDynamicImport} = importMap
              const res = await pkgDynamicImport()
              const exportModule = false && "react-window" === "react"
                ? (res?.default ?? res)
                : {...res}
              // All npm packages pre-built by vite will be converted to esm
              Object.defineProperty(exportModule, "__esModule", {
                value: true,
                enumerable: false
              })
              return function () {
                return exportModule
              }
            },
            shareConfig: {
              singleton: true,
              requiredVersion: "^1.8.10",
              
            }
          }
        ,
          "react/jsx-dev-runtime": {
            name: "react/jsx-dev-runtime",
            version: "18.2.0",
            scope: ["default"],
            loaded: false,
            from: "__mfe_internal__remote_workflow",
            async get () {
              if (false) {
                throw new Error(`[Module Federation] Shared module '${"react/jsx-dev-runtime"}' must be provided by host`);
              }
              usedShared["react/jsx-dev-runtime"].loaded = true
              const {"react/jsx-dev-runtime": pkgDynamicImport} = importMap
              const res = await pkgDynamicImport()
              const exportModule = false && "react/jsx-dev-runtime" === "react"
                ? (res?.default ?? res)
                : {...res}
              // All npm packages pre-built by vite will be converted to esm
              Object.defineProperty(exportModule, "__esModule", {
                value: true,
                enumerable: false
              })
              return function () {
                return exportModule
              }
            },
            shareConfig: {
              singleton: true,
              requiredVersion: "^18.2.0",
              
            }
          }
        ,
          "zod": {
            name: "zod",
            version: "4.3.6",
            scope: ["default"],
            loaded: false,
            from: "__mfe_internal__remote_workflow",
            async get () {
              if (false) {
                throw new Error(`[Module Federation] Shared module '${"zod"}' must be provided by host`);
              }
              usedShared["zod"].loaded = true
              const {"zod": pkgDynamicImport} = importMap
              const res = await pkgDynamicImport()
              const exportModule = false && "zod" === "react"
                ? (res?.default ?? res)
                : {...res}
              // All npm packages pre-built by vite will be converted to esm
              Object.defineProperty(exportModule, "__esModule", {
                value: true,
                enumerable: false
              })
              return function () {
                return exportModule
              }
            },
            shareConfig: {
              singleton: true,
              requiredVersion: "^4.3.6",
              
            }
          }
        
    }
      const usedRemotes = [
      ]
      export {
        usedShared,
        usedRemotes
      }
      