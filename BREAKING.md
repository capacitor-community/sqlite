# Breaking Changes

This is a comprehensive list of the breaking changes introduced in the major version releases.

## Versions

- [Version 9.x.x](#version-9xx)

## Version 9.x.x

### Capacitor 9

This plugin now supports **Capacitor 9**. The minimum Android SDK version is **26** and the iOS deployment target is **16.0**. Ensure your project meets these requirements before upgrading.

### iOS backups

The plugin no longer excludes the folder set with `iosDatabaseLocation` from iCloud and computer backups. To keep the databases out of backups, set `iosExcludeFromBackup` to `true` in the plugin configuration. The option only applies to a subfolder such as `Library/CapacitorDatabase`.

### iOS encryption secret

On iOS, the methods that read the encryption secret now reject while the Keychain cannot be read, for example when the device is locked. Before, `isSecretStored` returned `false` in this state.

### CocoaPods dependencies

With CocoaPods the plugin now requires SQLCipher 4.10 or newer and ZIPFoundation 0.9.19 or newer. Run `pod update SQLCipher ZIPFoundation` if your `Podfile.lock` has older versions.
