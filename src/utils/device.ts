import { Device } from "@capacitor/device";
import { Capacitor } from "@capacitor/core";

export const getDeviceInfo = async () => {
  if (!Capacitor.isNativePlatform()) console.warn("Not native platform — Device plugin may be limited on web");

  const info = await Device.getInfo();
  const id = await Device.getId();

  return { info, id };
};
