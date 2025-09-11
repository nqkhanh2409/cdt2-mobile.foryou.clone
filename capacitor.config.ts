import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.cdt2-mobile.foryou",
  appName: "CDT ForYou",
  webDir: "dist",
  plugins: {
    Keyboard: {
      resize: "body",
      resizeOnFullScreen: false,
    },
  },
};

export default config;
