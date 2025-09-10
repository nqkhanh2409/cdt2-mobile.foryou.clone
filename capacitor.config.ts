import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.cdt2-mobile.foryou",
  appName: "CDT ForYou",
  webDir: "dist",
  plugins: {
    Keyboard: {
      resize: "native", // hoặc "body" nếu muốn toàn bộ body đẩy lên
      style: "light",
      resizeOnFullScreen: false,
    },
  },
};

export default config;
