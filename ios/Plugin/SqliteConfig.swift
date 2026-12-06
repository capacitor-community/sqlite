//
//  config.swift
//  CapacitorCommunitySqlite
//
//  Created by  Quéau Jean Pierre on 01/01/2022.
//

public struct SqliteConfig {
    var iosDatabaseLocation: String?
    var iosExcludeFromBackup = false
    var iosIsEncryption: Int?
    var biometricAuth: Int?
    var biometricTitle: String?
    var iosKeychainPrefix: String?
}
