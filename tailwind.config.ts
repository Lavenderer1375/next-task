import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      fontFamily: {
        iranianSans: ["var(--font-iranian-sans)"],
      },
    },
  },
  plugins: [require("flowbite/plugin")],
};

export default config;
