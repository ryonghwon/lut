const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Exercise the original renderer's real color functions without booting Electron.
const source = fs.readFileSync(path.join(__dirname, '../src/renderer.js'), 'utf8');
const boundary = source.indexOf('let history=');
assert.ok(boundary > 0, 'renderer color section boundary exists');
class ImageData {
  constructor(width, height) { this.width = width; this.height = height; this.data = new Uint8ClampedArray(width * height * 4); }
}
const ctx = vm.createContext({
  Uint8ClampedArray, ImageData,
  document: {querySelector(selector) {
    assert.equal(selector, '#lut');
    return {getContext: () => ({createImageData: (w, h) => new ImageData(w, h), putImageData() {}})};
  }}
});
vm.runInContext(source.slice(0, boundary) + '\nsettings=defaults();globalThis.api={grade,defaults,preset,buildLut,applyLut,looks};', ctx);
const api = ctx.api;

test('neutral grading preserves RGB and zero preset strength disables every look', () => {
  for (const color of [[0,0,0],[1,1,1],[1,0,0],[0,1,0],[0,0,1],[0.23,0.61,0.88]]) {
    const actual = api.grade(...color, 'neutral', api.defaults());
    actual.forEach((v,i) => assert.ok(Math.abs(v-color[i]) < 1e-12));
    for (const [look] of api.looks) {
      const v = api.grade(...color, look, {...api.defaults(), strength: 0});
      v.forEach((value,i) => assert.ok(Math.abs(value-color[i]) < 1e-12));
    }
  }
});

test('identity texture contains all 32 blue slices in the expected orientation', () => {
  const lut = api.buildLut();
  assert.equal(lut.length, 1024*32*4);
  for (let b=0;b<32;b++) for(let g=0;g<32;g++) for(let r=0;r<32;r++) {
    const i=((31-g)*1024+b*32+r)*4;
    assert.deepEqual(Array.from(lut.slice(i,i+4)),[r,g,b].map(v=>Math.round(v*255/31)).concat(255));
  }
});

test('identity trilinear lookup preserves sampled RGB within one 8-bit step and alpha', () => {
  const input = new ImageData(256,1);
  for(let i=0;i<256;i++) input.data.set([i,(i*37)%256,(i*83)%256,i],i*4);
  const output=api.applyLut(input,api.buildLut());
  for(let i=0;i<input.data.length;i++) assert.ok(Math.abs(output.data[i]-input.data[i]) <= (i%4===3 ? 0 : 1));
});

test('all presets and extreme adjustments produce finite bounded RGB', () => {
  for(const [look] of api.looks) for(const value of [-100,100]) {
    const p={...api.defaults(),contrast:value,highlights:value,shadows:value,saturation:value,temperature:value,tint:value,exposure:value/50,fade:100};
    for(const color of [[0,0,0],[1,1,1],[0.2,0.5,0.8]]) {
      api.grade(...color,look,p).forEach(v=>assert.ok(Number.isFinite(v)&&v>=0&&v<=1));
    }
  }
});
