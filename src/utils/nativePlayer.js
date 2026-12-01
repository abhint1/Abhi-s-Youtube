import { Capacitor, registerPlugin } from "@capacitor/core";

const AtubePlayer = registerPlugin("AtubePlayer");

export const isNativeAndroid = () => Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android";

export const enterPictureInPicture = async () => {
  if (!isNativeAndroid()) throw new Error("Picture-in-Picture is available in the Android app only.");
  return AtubePlayer.enterPictureInPicture();
};
