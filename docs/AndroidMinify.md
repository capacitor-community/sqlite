<p align="center"><br><img src="https://user-images.githubusercontent.com/236501/85893648-1c92e880-b7a8-11ea-926d-95355b8175c7.png" width="128" height="128" /></p>
<h2 align="center">Minified builds on Android</h2>
<p align="center"><strong><code>@capacitor-community/sqlite</code></strong></p>

Capacitor 9 apps minify the Android release build by default. The plugin works with minified builds and you do not need to add your own rules.

The plugin ships the rules it needs in its `proguard-rules.pro` file, and SQLCipher ships its own rules. Both are applied to your app automatically.

If you added the following rules to `android/app/proguard-rules.pro` for an older version of the plugin, you can remove them. The `net.sqlcipher` package no longer exists.

```pro
-keep class net.sqlcipher.** { *; }
-keepclassmembers class net.sqlcipher.** { *; }
```

Read more about that topic here:

- https://capacitorjs.com/docs/android/troubleshooting
