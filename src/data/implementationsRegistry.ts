import type { AlgorithmImplementations } from "../types/implementations";
import type { AlgorithmKey } from "../algorithms/registry";

const implementationLoaders: Record<AlgorithmKey, () => Promise<AlgorithmImplementations>> = {
  "bubble-sort": () => import("./bubbleSortImplementations").then(module => module.bubbleSortImplementations),
  "selection-sort": () => import("./selectionSortImplementations").then(module => module.selectionSortImplementations),
  "insertion-sort": () => import("./insertionSortImplementations").then(module => module.insertionSortImplementations),
  "merge-sort": () => import("./mergeSortImplementations").then(module => module.mergeSortImplementations),
  "counting-sort": () => import("./countingSortImplementations").then(module => module.countingSortImplementations),
  "radix-sort": () => import("./radixSortImplementations").then(module => module.radixSortImplementations),
  "quick-sort": () => import("./quickSortImplementations").then(module => module.quickSortImplementations),
  "gnome-sort": () => import("./gnomeSortImplementations").then(module => module.gnomeSortImplementations),
  "heap-sort": () => import("./heapSortImplementations").then(module => module.heapSortImplementations),
  "cocktail-sort": () => import("./cocktailSortImplementations").then(module => module.cocktailSortImplementations),
  "odd-even-sort": () => import("./oddEvenSortImplementations").then(module => module.oddEvenSortImplementations),
  "bogo-sort": () => import("./bogoSortImplementations").then(module => module.bogoSortImplementations),
  "stooge-sort": () => import("./stoogeSortImplementations").then(module => module.stoogeSortImplementations),
  "pancake-sort": () => import("./pancakeSortImplementations").then(module => module.pancakeSortImplementations),
  "shell-sort": () => import("./shellSortImplementations").then(module => module.shellSortImplementations),
  "comb-sort": () => import("./combSortImplementations").then(module => module.combSortImplementations),
  "cycle-sort": () => import("./cycleSortImplementations").then(module => module.cycleSortImplementations),
  "bitonic-sort": () => import("./bitonicSortImplementations").then(module => module.bitonicSortImplementations),
  "bucket-sort": () => import("./bucketSortImplementations").then(module => module.bucketSortImplementations),
  "introsort": () => import("./introsortImplementations").then(module => module.introsortImplementations),
  "tim-sort": () => import("./timSortImplementations").then(module => module.timSortImplementations),
};

export function getImplementations(algorithmKey: AlgorithmKey) {
  return implementationLoaders[algorithmKey]();
}
