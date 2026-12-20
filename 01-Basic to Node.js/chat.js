// ----------------------------------------------------------------------------------------------------
// chat.js - Standard `.js` File Behavior
// ----------------------------------------------------------------------------------------------------
function chat() {
    console.log("Hello from chat.js");
}

// 🚨 Common Pitfall: You CANNOT uncomment both lines at once in the same file!
// Pick the ONE that matches `"type"` in your `package.json`:

// If package.json has `"type": "commonjs"` (or no type field):
// module.exports = chat;

// If package.json has `"type": "module"`:
export default chat;
