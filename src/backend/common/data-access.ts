import path from "path";
import fs from "fs";
import fsp from "fs/promises";
import { JsonDB } from "node-json-db";
import logger from "../logwrapper";
import * as dataPaths from "./data-paths";

export function deletePathInTmpDir(filePath: string): void {
    fs.unlinkSync(path.join(dataPaths.getTempPath(), filePath));
}

export async function deletePathInTmpDirAsync(filePath: string): Promise<void> {
    await fsp.unlink(path.join(dataPaths.getTempPath(), filePath));
}

export function deletePathInUserData(filePath: string): void {
    fs.unlinkSync(path.join(dataPaths.getUserDataPath(), filePath));
}

export async function deletePathInUserDataAsync(filePath: string): Promise<void> {
    await fsp.unlink(path.join(dataPaths.getUserDataPath(), filePath));
}

export function createFirebotDataDir() {
    if (!fs.existsSync(dataPaths.getUserDataPath())) {
        logger.info("Creating firebot-data folder...");
        fs.mkdirSync(dataPaths.getUserDataPath());
    }
}

export function getJsonDbInUserData(filePath: string) {
    const jsonDbPath = path.join(dataPaths.getUserDataPath(), filePath);
    return new JsonDB(jsonDbPath, true, true);
}

export async function makeDirInUserData(filePath: string): Promise<boolean> {
    try {
        const joinedPath = path.join(dataPaths.getUserDataPath(), filePath);
        await fsp.mkdir(joinedPath);
        return true;
    } catch (err) {
        logger.error(`Error creating ${filePath}`, err);
        return false;
    }
}

export function makeDirInUserDataSync(filePath: string): boolean {
    try {
        const joinedPath = path.join(dataPaths.getUserDataPath(), filePath);
        fs.mkdirSync(joinedPath);
        return true;
    } catch (err) {
        logger.error(`Error creating ${filePath}`, err);
        return false;
    }
}

export function copyResourceToUserData(
    resourcePath = "",
    resourceName: string,
    userDataDestination = ""
): void {
    try {
        const source = dataPaths.getPathInWorkingDir(
            resourcePath == null || resourcePath === ""
                ? path.join("resources", resourceName)
                : path.join("resources", resourcePath, resourceName)
        );

        const destination = dataPaths.getPathInUserData(
            path.join(userDataDestination, resourceName)
        );
        fs.writeFileSync(destination, fs.readFileSync(source));
    } catch (error) {
        logger.error(`Failed to copy resource ${resourceName}`, error);
    }
}