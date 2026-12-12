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

### CocoaPods

The plugin no longer supports CocoaPods. Your app must use Swift Package Manager. In an app that still uses CocoaPods, `npx cap sync ios` fails because the plugin has no podspec. See the [Capacitor documentation](https://capacitorjs.com/docs/ios/spm#using-spm-in-an-existing-capacitor-project) for how to migrate.

### Electron encryption secret

On Electron, `setEncryptionSecret` and `changeEncryptionSecret` now resolve when the encrypted databases in the database folder use the new passphrase and the passphrase is saved. They reject when a database in this folder is encrypted with another passphrase, and the saved passphrase then stays as it was. Before, they resolved in both cases.

`clearEncryptionSecret` now only removes the saved passphrase, as on Android and iOS. It no longer decrypts the databases. They keep their passphrase, so call `setEncryptionSecret` with the same passphrase to open them again.

The plugin now requires `electron-json-storage` 4.6.0 or newer.
