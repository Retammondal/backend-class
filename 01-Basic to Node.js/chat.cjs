// ----------------------------------------------------------------------------------------------------
// chat.cjs - Dedicated CommonJS Module
// ----------------------------------------------------------------------------------------------------
function chat() {
    console.log("Chat from CommonJS (.cjs)");
}

// CommonJS Export: wraps function(s) into an exported object
module.exports = { chat };

// ❌ export default chat;  --> SyntaxError! ES Module syntax is NEVER allowed in a `.cjs` file.
