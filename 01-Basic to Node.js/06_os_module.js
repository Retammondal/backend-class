// ----------------------------------------------------------------------------------------------------
// 05-node-os-module.js - Operating System & Hardware Info (`node:os`)
// ----------------------------------------------------------------------------------------------------
const os = require('node:os');                          // Built-in core module (no npm install needed)


// ====================================================================================================
// Part 1: CPU & System Architecture (`arch`, `availableParallelism`, `cpus`)
// ====================================================================================================

// 1. os.arch() --> CPU architecture the Node.js binary was compiled for ('x64', 'arm64', 'ia32')
console.log(os.arch());                                 // e.g., 'x64'

// 2. os.availableParallelism() --> Recommended number of parallel tasks/workers your machine can run
// 3. os.cpus().length          --> Total number of logical CPU cores on the hardware
console.log(os.availableParallelism());                 // e.g., 8 (or container CPU limit)
console.log(os.cpus().length);                          // e.g., 8 (each item has model, speed, times)

// 💡 Modern Node.js Tip (`availableParallelism()` vs `cpus().length`):
// Both often return the same number on a personal laptop, BUT in cloud servers / Docker containers
// where CPU usage is capped, `os.cpus().length` still reports the host's physical cores while
// `os.availableParallelism()` respects the container's limit. Always prefer `availableParallelism()`
// when deciding how many Worker Threads or Cluster workers to spawn!


// ====================================================================================================
// Part 2: OS Version, Release & Current User Info
// ====================================================================================================

// 1. os.version() --> Human-readable kernel/OS version string
console.log(os.version());                              // e.g., 'Windows 11 Home' or 'Darwin Kernel...'

// 2. os.release() --> Specific OS/kernel build release number
console.log(os.release());                              // e.g., '10.0.22631' (Win) or '23.5.0' (Mac)

// 3. os.userInfo() --> Returns an object with details about the currently logged-in OS user
//    Shape: { uid, gid, username, homedir, shell }
console.log(os.userInfo());
console.log(os.userInfo().username);                    // Extracts just the logged-in username


// ====================================================================================================
// Part 3: System Uptime & Memory (`uptime`, `totalmem`, `freemem`)
// ====================================================================================================

// 1. os.uptime() --> How long the ENTIRE COMPUTER has been running since last boot (in seconds)
// 💡 File 01 Comparison: `process.uptime()` = seconds THIS Node script has been running.
//                        `os.uptime()`      = seconds YOUR OS/MACHINE has been powered on!
console.log(os.uptime());                               // Output in seconds
// Convert to hours: (os.uptime() / 3600).toFixed(2)

// 2. os.totalmem() --> Total installed RAM on the machine (in bytes)
// 3. os.freemem()  --> Currently free/unused RAM available (in bytes)
console.log(os.totalmem());                             // Output in bytes
console.log(os.freemem());                              // Output in bytes

// 💡 Human-Readable Memory Conversion (Bytes -> Gigabytes):
// 1 KB = 1024 bytes | 1 MB = 1024^2 bytes | 1 GB = 1024^3 bytes
// const totalGB = (os.totalmem() / (1024 ** 3)).toFixed(2);
// const freeGB  = (os.freemem()  / (1024 ** 3)).toFixed(2);
// console.log(`RAM: ${freeGB} GB free / ${totalGB} GB total`);


// ====================================================================================================
// 💡 Bonus `node:os` Helpers & Quick Cheat Sheet
// ====================================================================================================
// Other handy methods you'll see in real backend projects:
// - os.platform() --> OS platform name ('win32', 'darwin', 'linux')
// - os.homedir()  --> Current user's home directory path (e.g., 'C:\Users\Retam')
// - os.tmpdir()   --> Default folder for temporary files (great for temporary file uploads!)
// - os.hostname() --> Computer/server network name
// - os.EOL        --> OS-specific End-Of-Line character ('\r\n' on Windows, '\n' on Mac/Linux)

/*
| Method                    | What It Returns                                  | Unit / Example    |
| :---                      | :---                                             | :---              |
| os.arch()                 | CPU architecture                                 | 'x64', 'arm64'    |
| os.availableParallelism() | Safe parallel worker count (container-aware)     | Integer (e.g., 8) |
| os.cpus()                 | Array of info objects for each logical CPU core  | Array (.length)   |
| os.version()              | Kernel / OS version name                         | 'Windows 11 Home' |
| os.release()              | Kernel / OS release build number                 | '10.0.22631'      |
| os.userInfo()             | Logged-in user object { username, homedir, ... } | Object            |
| os.uptime()               | Time since OS booted                             | Seconds           |
| os.totalmem()             | Total system RAM                                 | Bytes (/ 1024**3) |
| os.freemem()              | Available free RAM                               | Bytes (/ 1024**3) |
*/
