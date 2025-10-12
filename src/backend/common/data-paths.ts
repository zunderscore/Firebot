import electron from "electron";
import path from "path";
import fs from "fs";
import argv from "./argv-parser";

let app = electron.app;
if (app == null && globalThis.firebotAppDetails != null) {
    app = globalThis.firebotAppDetails as Electron.App;
}

const isDev = !app.isPackaged;

// This is the path to folder the app is currently living in. IE: C:\Users\<user>\AppData\Local\Firebot\app-4.0.0\
// This will change after every update.
const workingDirectoryRoot = process.platform === "darwin"
    ? process.resourcesPath
    : path.dirname(process.execPath);

const workingDirectoryPath = isDev
    ? path.join(app.getAppPath(), "build")
    : workingDirectoryRoot;

export function getWorkingDirectoryPath() {
    return workingDirectoryPath;
}


// Renderer process has to get `app` module via `d`, whereas the main process can get it directly
// app.getPath("userData") will return a string of the user's app data directory path.
// This is the path to the user data folder. IE: C:\Users\<user>\AppData\Roaming\Firebot\
// This stays the same after every update.
const appDataPath = app.getPath("appData");

let userDataPath: string, tmpDirectoryPath: string;

if (Object.hasOwn(argv, "fbuser-data-directory") && argv["fbuser-data-directory"] != null && argv["fbuser-data-directory"] !== "") {
    userDataPath = argv["fbuser-data-directory"] as string;
    tmpDirectoryPath = path.join(userDataPath, "./tmp");
} else {
    const rootUserDataPath = `${appDataPath + path.sep}Firebot`;
    userDataPath = `${rootUserDataPath + path.sep}v5`;
    tmpDirectoryPath = path.join(rootUserDataPath, "tmp");
}

export function getUserDataPath(): string {
    return userDataPath;
}

export function getTempPath(): string {
    return tmpDirectoryPath;
}

export function getPathInUserData(filePath: string): string {
    return path.join(userDataPath, filePath);
}

export function getPathInWorkingDir(filePath: string): string {
    return path.join(workingDirectoryPath, filePath);
}

export function getPathInTmpDir(filePath: string): string {
    return path.join(tmpDirectoryPath, filePath);
}

export function userDataPathExists(filePath: string): boolean {
    const joinedPath = path.join(userDataPath, filePath);
    return fs.existsSync(joinedPath);
}

export function userDataPathExistsSync(filePath: string): boolean {
    const joinedPath = path.join(userDataPath, filePath);
    return fs.existsSync(joinedPath);
}

export function workingDirPathExists(filePath: string): boolean {
    const joinedPath = path.join(workingDirectoryPath, filePath);
    return fs.existsSync(joinedPath);
}