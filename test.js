const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const elements = {};
const document = {
  querySelector(selector) {
    return elements[selector] ??= {
      dataset: {},
      value: selector === "#deck" ? "original" : "",
      addEventListener(event, handler) { this[event] = handler; }
    };
  }
};
const context = vm.createContext({ document });
for (const file of ["cards.js", "kids-cards.js", "app.js"]) {
  vm.runInContext(fs.readFileSync(`${__dirname}/${file}`, "utf8"), context);
}

const button = elements["#action"];
const picker = elements["#deck"];
const prompt = elements["#prompt"];
const card = elements[".card"];
const kids = new Set(vm.runInContext("kidsCards.map(card => card.prompt)", context));
const originals = new Set(vm.runInContext("cards.map(card => card.prompt)", context));
assert.equal(kids.size, vm.runInContext("kidsCards.length", context));

button.click();
assert(originals.has(prompt.textContent));
picker.value = "kids";
picker.change();
assert.equal(prompt.textContent, "Ready for your close-up?");
assert.equal(card.dataset.type, undefined);
const seen = new Set();
let previous;
for (let i = 0; i < kids.size; i++) {
  button.click();
  assert(kids.has(prompt.textContent));
  assert(!seen.has(prompt.textContent));
  assert.equal(card.dataset.type, "act");
  seen.add(prompt.textContent);
  previous = prompt.textContent;
  button.click();
}
assert.equal(seen.size, kids.size);
button.click();
assert(kids.has(prompt.textContent));
assert.notEqual(prompt.textContent, previous);
picker.value = "original";
picker.change();
assert.equal(prompt.textContent, "Ready for your close-up?");
button.click();
assert(originals.has(prompt.textContent));
