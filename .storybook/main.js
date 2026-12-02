import { mergeConfig } from "vite";

/** @type { import('@storybook/react-vite').StorybookConfig } */
export default {
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: ["@storybook/addon-docs"],
  framework: {
    name: "@storybook/react-vite",
    options: { builder: {} },
  },
  async viteFinal(config) {
    return mergeConfig(config, {
      resolve: {
        alias: {
          // For textlint
          assert: "assert",
          events: "events",
        },
      },
      legacy: {
        inconsistentCjsInterop: true // textlint
      },
      define: {
        // For @textlint/kernel
        "process.env.TIMING": false,
      },
    });
  },
  storySorts: [{ order: ["basics", ["Textarea", "Input"]] }],
};
