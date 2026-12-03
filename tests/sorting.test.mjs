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
const { getImplementations } = await server.ssrLoadModule('/src/data/implementationsRegistry.ts');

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

test('compact history reconstructs every frame and its details when stepping backward', () => {
  for (const [key, algorithm] of Object.entries(algorithmRegistry)) {
    const { defaultSize } = getVisualizationOptions(key);
    const input = Array.from({ length: defaultSize }, (_, i) => (defaultSize - i) % 7 + 1);
    const frames = algorithm.execute(input);
    const history = compactSortingSteps(frames);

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

test('each algorithm loads its own Python, Java, and JavaScript examples', async () => {
  await Promise.all(Object.keys(algorithmRegistry).map(async (key) => {
    const examples = await getImplementations(key);
    for (const language of ['python', 'java', 'javascript']) {
      assert.ok(examples[language]?.code.trim(), `${key} ${language}`);
    }
  }));
});
