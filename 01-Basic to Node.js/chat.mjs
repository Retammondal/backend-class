// ----------------------------------------------------------------------------------------------------
// chat.mjs - Dedicated ES Module (Default & Named Exports)
// ----------------------------------------------------------------------------------------------------

// ====================================================================================================
// Rule: Default Export vs. Named Export
// ====================================================================================================
// - A module can have AT MOST ONE `export default`, imported without `{}`.
// - A module can have MULTIPLE named `export { ... }`, imported inside `{}`.

function chat() {
    console.log("Hello");
}

function deleteChat() {
    console.log("Deleting Chat");
}

function createChat() {
    console.log("Creating Chat");
}

// 1. Default Export (Direct Function)
export default chat;                                    // Direct call: `import retam from './chat.mjs'; retam()`

// 💡 Alternative Default Export (Object):
// export default { chat };                             // Must access via property or destructuring:
                                                        // `import Func from './chat.mjs'; Func.chat()`

// 2. Named Exports (Multiple values)
export { deleteChat, createChat };

// ❌ module.exports = { chat }; --> ReferenceError! CommonJS syntax does NOT work in a `.mjs` file.
