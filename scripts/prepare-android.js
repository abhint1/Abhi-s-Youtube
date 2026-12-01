const fs = require("fs");
const path = require("path");

const androidRoot = path.join(process.cwd(), "android");
const manifestPath = path.join(androidRoot, "app/src/main/AndroidManifest.xml");
const mainActivityPath = path.join(androidRoot, "app/src/main/java/com/abhishek/abhiyoutube/MainActivity.java");
const pluginPath = path.join(androidRoot, "app/src/main/java/com/abhishek/abhiyoutube/AtubePlayerPlugin.java");

if (!fs.existsSync(manifestPath) || !fs.existsSync(mainActivityPath)) {
  throw new Error("Capacitor Android project files were not found. Run npx cap add android first.");
}

let manifest = fs.readFileSync(manifestPath, "utf8");
manifest = manifest.replace(/<activity([^>]*android:name="[^"]*MainActivity"[^>]*)>/, (match, attrs) => {
  let next = attrs;
  if (!/android:supportsPictureInPicture=/.test(next)) next += ' android:supportsPictureInPicture="true"';
  if (!/android:resizeableActivity=/.test(next)) next += ' android:resizeableActivity="true"';
  if (!/android:configChanges=/.test(next)) next += ' android:configChanges="screenSize|smallestScreenSize|screenLayout|orientation"';
  return `<activity${next}>`;
});
fs.writeFileSync(manifestPath, manifest);

let mainActivity = fs.readFileSync(mainActivityPath, "utf8");
if (!mainActivity.includes("AtubePlayerPlugin.class")) {
  mainActivity = mainActivity.replace(/(public class MainActivity extends BridgeActivity \{)/, `$1
    @Override
    public void onCreate(android.os.Bundle savedInstanceState) {
        registerPlugin(AtubePlayerPlugin.class);
        super.onCreate(savedInstanceState);
    }`);
  mainActivity = mainActivity.replace(/(import com\.getcapacitor\.BridgeActivity;)/, `$1
import com.abhishek.abhiyoutube.AtubePlayerPlugin;`);
  fs.writeFileSync(mainActivityPath, mainActivity);
}

const plugin = `package com.abhishek.abhiyoutube;

import android.app.PictureInPictureParams;
import android.os.Build;
import android.util.Rational;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "AtubePlayer")
public class AtubePlayerPlugin extends Plugin {
    @PluginMethod
    public void enterPictureInPicture(PluginCall call) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            call.reject("Picture-in-Picture requires Android 8.0 or newer.");
            return;
        }
        try {
            PictureInPictureParams params = new PictureInPictureParams.Builder()
                .setAspectRatio(new Rational(16, 9))
                .build();
            boolean entered = getActivity().enterPictureInPictureMode(params);
            if (!entered) {
                call.reject("Android could not enter Picture-in-Picture mode. Check device settings and app support.");
                return;
            }
            JSObject result = new JSObject();
            result.put("entered", true);
            call.resolve(result);
        } catch (Exception error) {
            call.reject("Unable to enter Picture-in-Picture mode: " + error.getMessage(), error);
        }
    }
}
`;
fs.writeFileSync(pluginPath, plugin);
console.log("ATUBE native PiP plugin and manifest configuration installed.");
