import resolve from "rollup-plugin-node-resolve";
import esbuild from "rollup-plugin-esbuild";
import serve from "rollup-plugin-serve";
import { terser } from "rollup-plugin-terser";
import ignoreWrapper  from './rollup-plugins/ignoreWrapper';
import json from '@rollup/plugin-json';

export default {
  input: ["src/slider-button-card.ts"],
  output: {
    dir: "./dist",
    format: "es",
  },
  plugins: [
    resolve(),
    esbuild({ target: "es2017" }),
    json(),
    terser(),
    serve({
      contentBase: "./dist",
      host: "0.0.0.0",
      port: 5000,
      allowCrossOrigin: true,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
    }),
    ignoreWrapper()
  ],
};
