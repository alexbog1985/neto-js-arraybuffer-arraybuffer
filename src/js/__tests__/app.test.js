import { ArrayBufferConverter } from '../app';

function getBuffer() {
  const data = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
  return (input => {
    const buffer = new ArrayBuffer(data.length * 2);
    const bufferView = new Uint16Array(buffer);
    for (let i = 0; i < input.length; i++) {
      bufferView[i] = input.charCodeAt(i);
    }
    return buffer;
  })(data);
};

let converter;
beforeEach(() => {
  converter = new ArrayBufferConverter();
});

describe('load()', () => {
  test('Должен сохранить переданный ArrayBuffer', () => {
    const arrayBuffer = getBuffer();
    converter.load(arrayBuffer);
    expect(converter.buffer).toBeInstanceOf(ArrayBuffer);
    expect(converter.buffer.byteLength).toBeGreaterThan(0);
  });
});

describe('toString()', () => {
  test('Должен вернуть строку', () => {
    const expectedString = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
    const arrayBuffer = getBuffer();
    converter.load(arrayBuffer);
    expect(converter.toString()).toBe(expectedString);
  });
});
