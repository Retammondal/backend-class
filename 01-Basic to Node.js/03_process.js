// ====================================================================================================
// Part 3: The Node.js `process` Object
// ====================================================================================================
// `process` is a Node.js-ONLY global object (no import/require needed; does NOT exist in browsers).
// It provides real-time information about, and control over, the currently running Node.js program.

console.log(process);                                   // Entire process object (env, versions, etc.)
console.log(process.version);                           // Node.js runtime version (e.g., 'v22.x.x')
console.log(process.pid);                               // Process ID; unique number for every run
console.log(process.platform);                          // OS platform ('win32', 'darwin', 'linux')
console.log(process.uptime());                          // Seconds since this Node process started
console.log(process.arch);                              // CPU architecture ('x64', 'arm64', 'ia32')

// ====================================================================================================
// 💡 Essential `process` Properties You'll Use in Real Projects
// ====================================================================================================
// 1. process.env           --> Accesses environment variables (API keys, DB URLs, PORT from .env).
// 2. process.argv          --> Array of command-line arguments passed when running `node file.js ...`.
// 3. process.cwd()         --> Returns the Current Working Directory path where Node was launched.
// 4. process.exit(0)       --> Immediately terminates the Node process (0 = success, 1 = error).
// 5. process.memoryUsage() --> Shows how much RAM (heap/RSS) your Node app is currently consuming.


// ====================================================================================================
// Part 4: Command-Line Arguments (`process.argv`)
// ====================================================================================================
// `argv` stands for "Argument Vector". It returns an array containing everything typed in the terminal
// to run this script.
//
// The first TWO items are ALWAYS fixed:
//   process.argv[0] --> Path to the Node.js executable (e.g., 'C:\\Program Files\\nodejs\\node.exe')
//   process.argv[1] --> Path to the current JS file    (e.g., 'C:\\project\\index.js')
//   process.argv[2] --> 1st custom argument passed by you
//   process.argv[3] --> 2nd custom argument passed by you (...and so on)
//
// Example Terminal Command:
//   node 01-node-globals-console-process.js Retam Happy
//
// Resulting `process.argv` Array:
//   [ '.../node.exe', '.../01-node-globals-console-process.js', 'Retam', 'Happy' ]

console.log(process.argv);                              // [node path, file path, ...rest arguments]

let myName = process.argv[2];
console.log(`Hi, ${myName}`);                           // Output: Hi, Retam

let mood = process.argv[3];
console.log(`${myName}'s Mood : ${mood}`);              // Output: Retam's Mood : Happy

// 💡 Pro Tips & Gotchas for `process.argv`:
// 1. Always Strings: Even if you pass `node app.js 42`, `process.argv[2]` is `"42"` (a string).
//    Convert numeric inputs with `Number(process.argv[2])` before doing math!
// 2. Spaces Need Quotes: To pass a multi-word value as ONE argument, wrap it in quotes:
//    `node app.js "Retam Mondal" "Very Happy"`
// 3. Clean Extraction: Use `process.argv.slice(2)` to grab ONLY your custom arguments without the
//    two fixed paths -> `const [userName, userMood] = process.argv.slice(2);`
