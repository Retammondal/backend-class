// ----------------------------------------------------------------------------------------------------
// 04-node-path-module.js - Cross-Platform File Paths (`node:path`)
// ----------------------------------------------------------------------------------------------------
const path = require('node:path');                      // Built-in core module (no npm install needed)


// ====================================================================================================
// Part 1: Why Use `node:path`? (`path.join` vs. `path.resolve`)
// ====================================================================================================
// Different Operating Systems use different path separators:
// - macOS / Linux : forward slash   -> data/users.json
// - Windows       : backslash       -> data\users.json
// Hardcoding slashes like `'retam/' + 'users.json'` can cause cross-platform bugs. The `path` module
// automatically builds the exact valid path for whatever OS your Node.js app is running on!

// --- 1. path.join(...segments) ---
// Simply joins path segments using the OS separator & cleans up messy slashes / `..`.
// Returns a RELATIVE path if the first segment is relative.
console.log(path.join('retam', "users.json"));          // Linux/Mac: 'retam/users.json'
                                                        // Windows  : 'retam\users.json'


// --- 2. path.resolve(...segments) ---
// Always returns an ABSOLUTE path (full path starting from the root drive/folder).
// - Relative Path : Depends on where you are (your Current Working Directory).
// - Absolute Path : Fixed full address from the root; does NOT depend on where you run from.
// Note: If you don't pass a root slash, `path.resolve()` prepends `process.cwd()` automatically!
console.log(path.resolve('retam', "users.json"));       // e.g., '/Users/you/project/retam/users.json'
                                                        // or    'C:\project\retam\users.json'

// 💡 Pro Tip (Pairing `path` with `fs` safely):
// `path.resolve('retam', 'users.json')` depends on WHERE you typed `node` in the terminal (CWD).
// To ALWAYS point relative to THIS script's own folder no matter where it's run from, use `__dirname`:
// const safeFilePath = path.join(__dirname, 'fs_module_practice', 'users.json');


// ====================================================================================================
// Part 2: Inspecting Path Parts (`basename`, `extname`, `dirname`, `parse`)
// ====================================================================================================

// 1. path.basename() --> Returns the LAST segment of a path (the file name + extension)
console.log(path.basename("retam/image.png"));          // Output: 'image.png'
// 💡 Bonus: Pass the extension as a 2nd argument to strip it -> path.basename("retam/image.png", ".png")
//    Output: 'image'

// 2. path.extname()  --> Returns the file EXTENSION (starting from the last `.`)
console.log(path.extname("retam/image.png"));           // Output: '.png'
// (Fixed note: `basename` gives the last segment/file name; `extname` gives just the extension!)

// 3. path.dirname()  --> Bonus companion: Returns the folder path WITHOUT the file name
// console.log(path.dirname("retam/image.png"));        // Output: 'retam'

// 4. path.parse()    --> Breaks a path string into an object with ALL its components!
console.log(path.parse("retam/image.png"));
/*
   Output:
   {
       root: '',                                        // Drive/root (e.g., '/' or 'C:\\' if absolute)
       dir:  'retam',                                   // Parent directory path
       base: 'image.png',                               // Full filename (name + ext)
       ext:  '.png',                                    // Extension only
       name: 'image'                                    // Filename WITHOUT extension
   }
*/
// 💡 Reverse Operation: `path.format(pathObject)` turns a parsed object back into a path string!


// ====================================================================================================
// Part 3: Checking Absolute vs. Relative Paths (`path.isAbsolute`)
// ====================================================================================================
// Returns a boolean (`true` or `false`) indicating whether a path starts from the OS root.

console.log(path.isAbsolute("retam/image.png"));        // Output: false (Relative path)
console.log(path.isAbsolute(__dirname));                // Output: true  (Full absolute path)


// ====================================================================================================
// 💡 Quick Cheat Sheet: `node:path` Methods
// ====================================================================================================
/*
| Method                 | What It Returns                                      | Example Output       |
| :---                   | :---                                                 | :---                 |
| path.join('a', 'b')    | OS-safe joined path (can be relative)                | 'a/b' or 'a\b'       |
| path.resolve('a', 'b') | Full absolute path from root (uses CWD if relative)  | '/root/.../a/b'      |
| path.basename(p)       | Final segment (filename + extension)                 | 'image.png'          |
| path.extname(p)        | File extension including the dot                     | '.png'               |
| path.dirname(p)        | Directory path excluding the filename                | 'retam'              |
| path.parse(p)          | Object with { root, dir, base, ext, name }           | { base: 'image.png'} |
| path.isAbsolute(p)     | Boolean: true if path starts from root               | true / false         |
*/
