const test = require("node:test");
const assert = require("node:assert/strict");
const { lineOffset } = require("../index.js");
const { lineString } = require("@turf/helpers");

test("offset keeps the name and moves the line", () => {
  const wire = lineString([[0, 0], [3, 0]], { name: "wire" });
  const moved = lineOffset(wire, 1, { units: "kilometers" });
  assert.equal(moved.properties.name, "wire");
  assert.equal(moved.geometry.coordinates.length, 2);
  assert.equal(typeof moved.geometry.coordinates[0][1], "number");
  assert.notEqual(moved.geometry.coordinates[0][1], 0);
  assert.equal(wire.geometry.coordinates[0][0], 0);
});

test("zero distance keeps the start", () => {
  const wire = lineString([[1, 2], [4, 2]], { name: "wire" });
  const moved = lineOffset(wire, 0, { units: "kilometers" });
  assert.equal(moved.geometry.coordinates[0][0], 1);
  assert.equal(moved.geometry.coordinates[0][1], 2);
  assert.equal(moved.properties.name, "wire");
});
