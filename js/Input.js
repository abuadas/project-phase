/** This is tracker or listener for keyboard keys (inputs) which pressed down and setting its value true or false */
const Keys = {};
window.addEventListener("keydown", e => Keys[e.key] = true);
window.addEventListener("keyup", e => Keys[e.key] = false);
