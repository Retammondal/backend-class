// ----------------------------------------------------------------------------------------------------
// 03-node-fs-module.js - Node.js File System (Sync, Callbacks, Promises, JSON & Folders)
// ----------------------------------------------------------------------------------------------------

import {createRequire} from 'node:module';
const require = createRequire(import.meta.url)
const __dirname = createRequire(import.meta.dirname)
const __filename = createRequire(import.meta.filename)

// ====================================================================================================
// Part 1: Importing Built-in Modules (`node:` Prefix) & Practice Sandbox Setup
// ====================================================================================================
// CommonJS Method to load a module in a file: `require(...)`
const fs = require('node:fs');                          // Sync & Callback-based File System API
const afs = require('node:fs/promises');                // Promise-based Async File System API

// 💡 Why use the `node:` prefix (e.g., 'node:fs' instead of 'fs')?
// It explicitly tells Node.js to load its built-in core module. This prevents naming conflicts if
// an npm package with a similar name ever gets installed in `node_modules`.

// Create our dedicated sandbox folder synchronously FIRST so all practice files stay inside it
const BASE_DIR = 'fs_module_practice';
fs.mkdirSync(BASE_DIR, { recursive: true });


// ====================================================================================================
// Part 2: Writing Files (Sync vs. Callback Async vs. Promise Async)
// ====================================================================================================

// --- 1. Synchronous Method (Any method ending in `Sync` blocks the main thread until done) ---
// Accepted data types: String, Buffer, TypedArray, or DataView (NOT raw numbers/objects!).
// Behavior:
//   - Creates the file if it does NOT exist, then writes the data.
//   - If the file ALREADY exists, it clears all previous data and overwrites it with the new data.

fs.writeFileSync(`${BASE_DIR}/hello.txt`, '123');
fs.writeFileSync(`${BASE_DIR}/hello.txt`, 'Hello, I am Retam'); // Overwrites '123' completely
console.log("Data Write Completed");


// --- 2. Callback-Based Async (Non-blocking; older Node style) ---
fs.writeFile(`${BASE_DIR}/hello.txt`, 'This is Callback-based Asynchronous', (error) => {
    if (error) {
        console.log("Error aa gaya Bhaiya");
        return;                                         // 💡 Always `return` so success doesn't log!
    }
    console.log("Data Write Done");
});


// --- 3. Promise-Based Async (Non-blocking; modern async/await style using `node:fs/promises`) ---
async function writeFile(content = 'This is Promise Based Async') {
    try {
        await afs.writeFile(`${BASE_DIR}/hello.txt`, content);  // Resolves to `undefined` on success
    } catch (error) {
        console.log(error.message);
    }
}
writeFile();

console.log("Final");                                   // Runs BEFORE the async writes finish!

// 🚨 Race Condition Warning:
// Because BOTH async writes above (Callback & Promise) are queued at the exact same time without
// waiting for each other, they race to edit `hello.txt`! Depending on OS timing, whichever finishes
// last wins — or their data can even get scrambled/corrupted.
// Fix: Chain or `await` file operations sequentially inside one `async` function.


// ====================================================================================================
// Part 3: Reading Files (Encoding vs. Raw `<Buffer>`)
// ====================================================================================================
async function readFile(filePath) {
    try {
        // Without 'utf8', Node returns raw binary bytes: <Buffer 54 68 69 73 ...>
        // Passing 'utf8' decodes those bytes back into a readable human string.
        const data = await afs.readFile(filePath, 'utf8');
        console.log(data);
    } catch (error) {
        console.log(error.message);                     // e.g., ENOENT if file does not exist
    }
}
readFile(`${BASE_DIR}/nishant.txt`);                    // Triggers catch block if file is missing
readFile(`${BASE_DIR}/hello.txt`);


// ====================================================================================================
// Part 4: Working with JSON Files (Write, Read & Append)
// ====================================================================================================

// --- Writing JSON ---
async function writeJson(data) {
    try {
        // `writeFile` only accepts Strings/Buffers — passing a JS object directly throws an error!
        // Syntax: JSON.stringify(value, replacer, space)
        // `null` = include all keys | `2` = format with 2-space pretty indentation
        await afs.writeFile(`${BASE_DIR}/students.json`, JSON.stringify(data, null, 2));
    } catch (error) {
        console.log(error.message);
    }
}

let student = {
    name: "Dhruv",
    age: 19,
    gender: 'male'
};
writeJson(student);


// --- Reading JSON ---
async function readJson() {
    try {
        const data = await afs.readFile(`${BASE_DIR}/students.json`, 'utf-8');
        console.log(data);                              // This is still a JSON String!

        // 💡 AI Note: To use properties like `parsed.name` in JS, convert the string back with:
        // const parsed = JSON.parse(data);
    } catch (error) {
        console.log(error.message);
    }
}
readJson();


// --- Appending to JSON (Practice Example & Gotcha) ---
async function append(data) {
    try {
        await afs.appendFile(`${BASE_DIR}/students.json`, ",\n" + JSON.stringify(data, null, 2));
    } catch (error) {
        console.log(error.message);
    }
}
append({ "name": "Retam", "age": 20, 'gender': 'male' });

// 💡 JSON Append Gotcha:
// Using `appendFile` produces `{...},\n{...}`, which is NOT valid JSON (JSON.parse will fail!).
// In real projects, store an Array `[...]` in the JSON file and update it in 3 steps:
//   1. Read & `JSON.parse()` the array  ->  2. `arr.push(newStudent)`  ->  3. `writeFile()` it back.


// ====================================================================================================
// Part 5: Appending Plain Text & Deleting Files
// ====================================================================================================

// `appendFile` adds content to the END of a file (creates the file if missing; keeps existing text).
async function appendText() {
    try {
        await afs.appendFile(`${BASE_DIR}/hello.txt`, "\nHello Ji");
    } catch (error) {
        console.log(error.message);
    }
}
appendText();
appendText();
appendText();


// `unlink` permanently deletes a single file (does NOT go to Recycle Bin / Trash!).
async function deleteFile(filePath) {
    try {
        await afs.unlink(filePath);
    } catch (error) {
        console.log(error.message);
    }
}
// deleteFile(`${BASE_DIR}/students.json`);


// ====================================================================================================
// Part 6: Creating, Reading & Renaming Directories (Folders)
// ====================================================================================================

// 1. Standard mkdir (Fails if parent folder doesn't exist OR if folder already exists)
async function createFolder(name) {
    try {
        await afs.mkdir(name);
    } catch (error) {
        console.log(error.message);
    }
}
createFolder(`${BASE_DIR}/retam`);
createFolder(`${BASE_DIR}/retam/file`);                 // Only works if 'retam' ALREADY exists!

// 2. Recursive mkdir (✅ Best practice for nested paths)
// Creates all missing parent folders automatically AND doesn't throw if the folder already exists!
async function createFolderRecursive(name) {
    try {
        await afs.mkdir(name, { recursive: true });
    } catch (error) {
        console.log(error.message);
    }
}
createFolderRecursive(`${BASE_DIR}/retam/newFile/Hello`);

// 3. Creating a file inside nested folders (parent folder must already exist)
async function createFile(filePath, data) {
    try {
        await afs.writeFile(filePath, data);
    } catch (error) {
        console.log(error.message);
    }
}
createFile(`${BASE_DIR}/retam/image.png`, "photo");     // Nested folder path + file name

// 4. Reading a folder's contents
async function readFolder(name) {
    try {
        // Returns an array of filenames/subfolders: [ 'file', 'image.png', 'newFile' ]
        // Add `{ recursive: true }` as the 2nd argument to also list items inside nested subfolders!
        const data = await afs.readdir(name);
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}
readFolder(`${BASE_DIR}/retam`);
readFolder(`${BASE_DIR}/retam/newFile`);

// 5. Renaming / Moving a File or Folder
// Conceptually like: read file -> copy & paste with new name -> delete old file.
// Node does this in ONE built-in step using `afs.rename(oldPath, newPath)`:
// await afs.rename(`${BASE_DIR}/hello.txt`, `${BASE_DIR}/renamed-hello.txt`);


// ====================================================================================================
// Part 7: Directory Globals & Relative Path Shortcuts
// ====================================================================================================
// Note: `__dirname` and `__filename` are built-in to CommonJS files (require).
// (In ES Modules, use `import.meta.dirname` and `import.meta.filename` in Node v20.11+).

console.log("------------------");
console.log(__dirname);                                 // Full path of the folder holding this file
console.log(__filename);                                // Full path including this file's name

readFolder(BASE_DIR);                                   // Lists everything created in our sandbox!
readFolder(__dirname);                                  // Lists all files/folders in THIS file's dir
readFolder(".");                                        // "."  --> Current Working Directory (CWD)
readFolder("..");                                       // ".." --> Parent directory (up one level)


// ====================================================================================================
// Part 8: Homework Reference (`rmdir`, `rm`, `copyFile` & `cp`)
// ====================================================================================================

// 1. rmdir() --> Removes an EMPTY directory only (throws ENOTEMPTY if files are inside)
async function removeEmptyFolder(folderPath) {
    try {
        await afs.rmdir(folderPath);
        console.log("Empty folder removed:", folderPath);
    } catch (error) {
        console.log(error.message);
    }
}
// removeEmptyFolder(`${BASE_DIR}/retam/file`);

// 2. rm() --> Modern universal deleter (works on files AND non-empty folders!)
// - `recursive: true` : Deletes the folder AND everything inside it (like `rm -rf`).
// - `force: true`     : Ignores errors if the path does not exist.
async function removeAnything(targetPath) {
    try {
        await afs.rm(targetPath, { recursive: true, force: true });
        console.log("Removed:", targetPath);
    } catch (error) {
        console.log(error.message);
    }
}
// removeAnything(BASE_DIR);                            // Quick reset: deletes the entire sandbox!

// 3. copyFile() & cp() --> Copying single files vs. entire folders
async function copyItems() {
    try {
        // Copy a SINGLE file (creates/overwrites destination)
        await afs.copyFile(`${BASE_DIR}/hello.txt`, `${BASE_DIR}/hello-backup.txt`);

        // Copy an ENTIRE folder and all nested contents (Node v16.7+)
        await afs.cp(`${BASE_DIR}/retam`, `${BASE_DIR}/retam-backup`, { recursive: true });
        console.log("Copy completed!");
    } catch (error) {
        console.log(error.message);
    }
}
// copyItems();
