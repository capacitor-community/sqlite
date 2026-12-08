import { GlobalSQLite } from '../GlobalSQLite';

import { UtilsFile } from './utilsFile';
import { UtilsSQLite } from './utilsSQLite';

export class UtilsSecret {
  private globalUtil: GlobalSQLite = new GlobalSQLite();
  private sqliteUtil: UtilsSQLite = new UtilsSQLite();
  private fileUtil: UtilsFile = new UtilsFile();
  /** ALWAYS write with setSync(). getSync() never returns while a set() is still writing. */
  private storage = require('electron-json-storage');

  public isPassphraseValid(passphrase: string): boolean {
    let isValid = false;
    const secret = this.getPassphrase();
    if (secret === passphrase) {
      isValid = true;
    }
    return isValid;
  }
  public isSecretStored(): boolean {
    const secret = this.getPassphrase();
    if (secret.length <= 0) return false;
    return true;
  }
  public async setEncryptSecret(passphrase: string): Promise<void> {
    // A database that was encrypted before a passphrase was stored uses the built-in secret.
    await this.changeEncryptSecret({ oldPassphrase: this.globalUtil.secret, passphrase });
  }
  /**
   * NEVER wait for I/O in here. Another plugin call could then open a database with the old passphrase.
   */
  public async changeEncryptSecret({
    oldPassphrase,
    passphrase,
  }: {
    oldPassphrase: string;
    passphrase: string;
  }): Promise<void> {
    const changedFilePaths: string[] = [];
    try {
      for (const fileName of await this.getEncryptedDatabaseFileNames()) {
        const filePath = this.fileUtil.getFilePath(fileName);
        // A database can already have the new passphrase, because clearEncryptSecret() does not decrypt it.
        if (this.sqliteUtil.isDBEncryptedWith(filePath, { passphrase })) {
          continue;
        }
        if (!this.sqliteUtil.isDBEncryptedWith(filePath, { passphrase: oldPassphrase })) {
          throw new Error(`${fileName} is encrypted with another passphrase`);
        }
        this.sqliteUtil.changePassword(filePath, oldPassphrase, passphrase);
        changedFilePaths.push(filePath);
      }
      this.setPassphrase(passphrase);
    } catch (err) {
      for (const filePath of changedFilePaths) {
        this.sqliteUtil.changePassword(filePath, passphrase, oldPassphrase);
      }
      throw new Error(`changeEncryptSecret: ${err}`);
    }
  }
  public clearEncryptSecret(): void {
    const data = this.storage.getSync('userData');
    delete data.passphrase;
    this.storage.setSync('userData', data);
  }
  public checkEncryptSecret(passphrase: string): boolean {
    const storedPassphrase = this.getPassphrase();
    if (storedPassphrase.length <= 0) {
      throw new Error(`checkEncryptSecret: No passphrase stored`);
    }
    if (storedPassphrase === passphrase) {
      return true;
    } else {
      return false;
    }
  }
  private async getEncryptedDatabaseFileNames(): Promise<string[]> {
    const fileNames = await this.fileUtil.getFileList(this.fileUtil.getDatabasesPath());
    return fileNames.filter(
      (fileName) =>
        // getFileList() also returns zip files.
        this.fileUtil.getExtName(fileName) === '.db' &&
        this.sqliteUtil.isDBEncrypted(this.fileUtil.getFilePath(fileName)),
    );
  }
  public getPassphrase(): string {
    const data = this.storage.getSync('userData');
    const keys = Object.keys(data);
    if (data == null || keys.length <= 0) return '';
    if (Object.keys(data).includes('passphrase')) {
      return data.passphrase;
    } else {
      return '';
    }
  }
  private setPassphrase(passphrase: string): void {
    const data = this.storage.getSync('userData');
    data.passphrase = passphrase;
    this.storage.setSync('userData', data);
  }
}
