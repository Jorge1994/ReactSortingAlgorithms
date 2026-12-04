import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createServer } from 'vite';

const server = await createServer({
  configFile: false,
  appType: 'custom',
  server: { middlewareMode: true, ws: false, watch: null },
});
after(() => server.close());

const { algorithmRegistry } = await server.ssrLoadModule('/src/algorithms/registry.ts');
const { getVisualizationOptions, normalizeArraySize } = await server.ssrLoadModule(
  '/src/algorithms/visualizationOptions.ts',
);
const { compactSortingSteps } = await server.ssrLoadModule('/src/utils/arrayHistory.ts');
const { findSwappedPositions } = await server.ssrLoadModule('/src/utils/arrayMotion.ts');
const { getImplementations } = await server.ssrLoadModule('/src/data/implementationsRegistry.ts');
const { algorithmInfoRegistry } = await server.ssrLoadModule('/src/algorithms/infoRegistry.ts');
const { generateNearlySortedArray } = await server.ssrLoadModule('/src/utils/arrayGenerator.ts');

test('Cocktail Sort marks every position as final, including the center of an odd-length array', () => {
  const steps = algorithmRegistry['cocktail-sort'].execute([5, 4, 3, 2, 1]);
  const finalPositions = steps.filter(step => step.type === 'set-sorted').flatMap(step => step.indices);
  assert.deepEqual(finalPositions.sort((a, b) => a - b), [0, 1, 2, 3, 4]);
  assert.deepEqual(steps.at(-1).array, [1, 2, 3, 4, 5]);
});

test('Pancake Sort counts key comparisons only when looking for the maximum', () => {
  const steps = algorithmRegistry['pancake-sort'].execute([3, 1, 2]);
  assert.deepEqual(steps.at(-1).array, [1, 2, 3]);
  assert.equal(steps.filter(step => step.type === 'compare').length, 3);
  assert.equal(steps.at(-1).metadata.comparisons, 3);
});

test('single-element Bucket and Tim traces emit a sorted frame and empty generators stay empty', () => {
  for (const key of ['bucket-sort', 'tim-sort']) {
    const [frame] = algorithmRegistry[key].execute([7]);
    assert.deepEqual(frame.array, [7]);
    assert.equal(frame.type, 'set-sorted');
  }
  assert.deepEqual(generateNearlySortedArray(0), []);
});

test('Introsort heap fallback stays inside a partition starting after index zero', () => {
  const input = Array.from({ length: 49 }, (_, i) => 1 + (i * i + i * 10 + Math.floor(i / 10)) % 4);
  const steps = algorithmRegistry.introsort.execute(input);
  const fallback = steps.find(step => step.metadata?.currentPhase?.includes('Depth limit reached'));

  assert.ok(fallback?.indices[0] > 0);
  assert.deepEqual(steps.at(-1).array, [...input].sort((a, b) => a - b));
});

test('Bitonic Sort defaults to 16 and sorts each size offered by its control', () => {
  const options = getVisualizationOptions('bitonic-sort');

  assert.equal(options.defaultSize, 16);
  assert.deepEqual(options.allowedSizes, [16, 32, 64]);
  assert.equal(normalizeArraySize(15, options), 16);
  for (const size of options.allowedSizes) {
    assert.equal(normalizeArraySize(size, options), size);
    const input = Array.from({ length: size }, (_, i) => size - i);
    const steps = algorithmRegistry['bitonic-sort'].execute(input);
    assert.deepEqual(steps.at(-1).array, [...input].reverse());
  }
});

test('Bogo Sort reports the attempt limit without falsely marking the array sorted', (context) => {
  const options = getVisualizationOptions('bogo-sort');
  const input = [5, 4, 3, 2, 1];
  context.mock.method(Math, 'random', () => 0.99);

  assert.equal(normalizeArraySize(100, options), input.length);
  const steps = algorithmRegistry['bogo-sort'].execute(input);
  const last = steps.at(-1);
  assert.equal(last.type, 'highlight');
  assert.match(last.metadata.stopReason, /stopped after 100 shuffles/);
  assert.deepEqual(last.array, input);
});

test('Stooge Sort limits the visualization to 12 elements', () => {
  const options = getVisualizationOptions('stooge-sort');
  const size = normalizeArraySize(100, options);
  const input = Array.from({ length: size }, (_, i) => size - i);

  assert.equal(size, 12);
  const steps = algorithmRegistry['stooge-sort'].execute(input);
  assert.deepEqual(steps.at(-1).array, [...input].reverse());
});

test('compact history reconstructs every emitted frame and its details when stepping backward', () => {
  for (const [key, algorithm] of Object.entries(algorithmRegistry)) {
    const { defaultSize } = getVisualizationOptions(key);
    const input = Array.from({ length: defaultSize }, (_, i) => (defaultSize - i) % 7 + 1);
    const frames = [];
    const history = compactSortingSteps(emit => algorithm.record(input, frame => {
      frames.push(frame);
      emit(frame);
    }));

    assert.equal(history.steps.length, frames.length, key);
    for (let index = frames.length - 1; index >= 0; index--) {
      const { array, ...details } = frames[index];
      assert.deepEqual(history.readArray(index), array, `${key} frame ${index}`);
      assert.deepEqual(history.steps[index], details, `${key} details ${index}`);
    }
    assert.equal(history.readArray(-1), undefined);
    assert.equal(history.readArray(frames.length), undefined);
  }
});

test('all algorithms accept empty input without emitting invalid frames', () => {
  for (const [key, algorithm] of Object.entries(algorithmRegistry)) {
    assert.deepEqual(algorithm.execute([]), [], key);
    algorithm.record([], () => assert.fail(`${key} emitted an empty-input frame`));
  }
});

test('Counting Sort accepts a bounded integer range and reports unsupported inputs', () => {
  const { execute } = algorithmRegistry['counting-sort'];
  assert.deepEqual(execute([253, -2, 0, -2]).at(-1).metadata.outputArray, [-2, -2, 0, 253]);
  for (const input of [[1.5, 0], [NaN, 0], [Infinity], [Number.MAX_SAFE_INTEGER + 1]]) {
    const [frame] = execute(input);
    assert.match(frame.metadata.stopReason, /safe integers/);
    assert.deepEqual(frame.array, input);
  }
  const wideRange = execute([-1, 255]);
  assert.equal(wideRange.length, 1);
  assert.match(wideRange[0].metadata.stopReason, /256 consecutive integers/);
});

test('all 21 recorders produce the sorted result at their largest configured size', () => {
  for (const [key, algorithm] of Object.entries(algorithmRegistry)) {
    const { maxSize, minValue, maxValue } = getVisualizationOptions(key);
    const input = key === 'bogo-sort'
      ? Array.from({ length: maxSize }, (_, index) => minValue + index)
      : Array.from({ length: maxSize }, (_, index) => maxValue - index % (maxValue - minValue + 1));
    const history = compactSortingSteps(emit => algorithm.record(input, emit));
    const lastIndex = history.steps.length - 1;
    const result = key === 'counting-sort'
      ? history.steps[lastIndex].metadata.outputArray
      : history.readArray(lastIndex);
    assert.deepEqual(result, [...input].sort((a, b) => a - b), key);
  }
});

test('Shell Sort reports shifts and placements as writes', () => {
  const frames = algorithmRegistry['shell-sort'].execute([2, 1, 3]);
  assert.deepEqual(frames.at(-1).array, [1, 2, 3]);
  assert.deepEqual(frames.filter(frame => frame.type === 'move').map(frame => frame.metadata.writes), [1, 2, 3]);
  assert.equal(frames.at(-1).metadata.writes, 3);
  assert.ok(frames.every(frame => frame.metadata.swaps === 0));
});

test('each algorithm loads its own Python, Java, and JavaScript examples', async () => {
  await Promise.all(Object.keys(algorithmRegistry).map(async (key) => {
    const examples = await getImplementations(key);
    for (const language of ['python', 'java', 'javascript']) {
      assert.ok(examples[language]?.code.trim(), `${key} ${language}`);
    }
  }));
});

test('only a real exchange of two values is animated as a swap', () => {
  assert.deepEqual(findSwappedPositions([5, 1, 5, 2], [2, 1, 5, 5]), [0, 3]);
  assert.deepEqual(findSwappedPositions([2, 1, 5, 5], [5, 1, 5, 2]), [0, 3]);
  assert.equal(findSwappedPositions([1, 2], [2, 2]), undefined);
  assert.equal(findSwappedPositions([-1, 2], [2, -1]), undefined);
  assert.equal(findSwappedPositions([3, 2, 1], [1, 3, 2]), undefined);
});

test('Counting Sort records the source and output slot for every placement', () => {
  const input = [3, 0, 3, 1, 0];
  const frames = algorithmRegistry['counting-sort'].execute(input);
  const placements = frames.filter(frame => frame.type === 'count-placement');

  assert.equal(placements.length, input.length);
  for (const { indices, metadata } of placements) {
    assert.equal(metadata.outputArray[metadata.toPosition], input[indices[0]]);
  }
  assert.deepEqual(frames.at(-1).metadata.outputArray, [0, 0, 1, 3, 3]);
});

test('Radix Sort clears one auxiliary slot at a time during each copy-back pass', () => {
  const input = [20, 2, 11, 10, 2];
  const frames = algorithmRegistry['radix-sort'].execute(input);
  const copies = frames.filter(frame => frame.type === 'swap' && frame.indices.length === 1);

  assert.equal(copies.length, input.length * 2);
  for (const { array, auxiliaryArray, indices: [index] } of copies) {
    assert.ok(auxiliaryArray.slice(0, index + 1).every(value => value === undefined));
    assert.ok(auxiliaryArray.slice(index + 1).every(value => typeof value === 'number'));
    assert.equal(typeof array[index], 'number');
  }
  assert.deepEqual(frames.at(-1).array, [2, 2, 10, 11, 20]);
});

test('Bucket Sort keeps distribution and collection positions distinct with duplicates', () => {
  const input = [8, 7, 5, 6, 8, 5, 10];
  const frames = algorithmRegistry['bucket-sort'].execute(input);
  const distributions = frames.filter(frame =>
    frame.type === 'bucket-operation' && frame.indices.length && frame.metadata.operationType === 'distribute',
  );
  const collections = frames.filter(frame => frame.type === 'set-sorted');

  assert.deepEqual(distributions.map(frame => frame.indices[0]), input.map((_, index) => index));
  assert.deepEqual(collections.map(frame => frame.indices[0]), input.map((_, index) => index));
  for (const { indices: [index], metadata } of collections) {
    assert.equal(metadata.buckets.flat()[index], metadata.elementValue);
  }
  assert.deepEqual(frames.at(-1).array, [5, 5, 6, 7, 8, 8, 10]);
});

test('the three distribution visualizers can replay maximum-sized arrays', () => {
  for (const key of ['counting-sort', 'radix-sort', 'bucket-sort']) {
    const { maxSize, minValue, maxValue } = getVisualizationOptions(key);
    const range = maxValue - minValue + 1;
    const inputs = [
      Array.from({ length: maxSize }, (_, index) => maxValue - Math.floor(index * range / maxSize)),
      Array.from({ length: maxSize }, (_, index) => minValue + (index * 17) % 8),
      Array(maxSize).fill(minValue),
    ];
    for (const input of inputs) {
      const frames = algorithmRegistry[key].execute(input);
      const history = compactSortingSteps(frames);
      const lastIndex = frames.length - 1;
      const result = key === 'counting-sort'
        ? history.steps[lastIndex].metadata.outputArray
        : history.readArray(lastIndex);

      assert.equal(result.length, maxSize);
      assert.deepEqual(result, [...input].sort((a, b) => a - b), key);
      for (let index = lastIndex; index >= 0; index--) {
        assert.deepEqual(history.readArray(index), frames[index].array, `${key} frame ${index}`);
      }
    }
  }
});

test('Radix Sort handles an empty array and zeros and visibly rejects unsupported values', () => {
  const { execute } = algorithmRegistry['radix-sort'];
  assert.deepEqual(execute([]), []);
  const zeroFrames = execute([0, 0]);
  assert.deepEqual(zeroFrames.at(-1).array, [0, 0]);
  assert.match(zeroFrames[0].metadata.currentPhase, /\(1 digit\)/);
  for (const input of [[-1, 0, 2], [1.5], [NaN]]) {
    const [frame] = execute(input);
    assert.match(frame.metadata.stopReason, /non-negative safe integers/);
    assert.deepEqual(frame.array, input);
  }
});

test('Merge Sort counts each placement into the merged range as a write', () => {
  const frames = algorithmRegistry['merge-sort'].execute([3, 1, 2, 1]);
  const finalCounters = frames.at(-1).metadata;
  assert.equal(finalCounters.swaps, 0);
  assert.equal(finalCounters.writes, frames.filter(frame => frame.type === 'move').length);
  assert.equal(finalCounters.writes, 8);
});

test('the comparison metadata marks the adaptive versions of Tim and Odd-Even Sort', () => {
  for (const key of ['tim-sort', 'odd-even-sort']) {
    assert.equal(algorithmInfoRegistry[key].adaptive, true);
    const input = Array.from({ length: 100 }, (_, index) => index);
    assert.equal(algorithmRegistry[key].execute(input).at(-1).metadata.comparisons, 99);
  }
});
