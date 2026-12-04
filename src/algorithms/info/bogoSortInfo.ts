import { algorithmNames } from '../catalogue';
import type { AlgorithmInfo } from "../../types/algorithmInfo";

export const bogoSortInfo: AlgorithmInfo = {
  name: algorithmNames['bogo-sort'],
  description: "**Bogo Sort** checks whether the array is ordered and repeatedly shuffles it until it is. With n distinct values and uniform independent shuffles, each attempt succeeds with probability 1/n!, so an initially unsorted array needs n! shuffles on average. For 10 distinct values that is 3,628,800 attempts. Duplicates increase the chance of success. The visualizer stops after 100 attempts.",
  complexity: {
    time: { best: "O(n)", average: "Θ(n·n!)", worst: "Unbounded" },
    space: { best: "O(1)", average: "O(1)", worst: "O(1)" },
    justifications: {
      timeComplexity: {
        best: "If the array is already sorted only n-1 comparisons are required to confirm order.",
        average: "For distinct keys, n! shuffles are expected and each Fisher–Yates shuffle costs Θ(n).",
        worst: "The uncapped algorithm has no finite worst-case bound; the visualizer stops after 100 attempts.",
      },
      spaceComplexity: {
        best: "Only small constant extra memory used for counters and swaps.",
        average: "Constant additional space.",
        worst: "Constant additional space.",
      },
    },
  },
  
  stable: false,
  inPlace: true,
  online: false,

  advantages: [
    "Very simple to implement",
    "Useful as a teaching example to contrast with efficient algorithms",
  ],
  disadvantages: [
    "Extremely inefficient",
    "Not suitable for any practical use",
  ],
  useCases: ["Educational demonstrations", "Humorous examples"],
  keyCharacteristics: [
    "Randomized algorithm",
    "Relies on permutations/shuffles",
    "Factorial expected time",
  ],
  phases: [
    "Check the order: Scan adjacent pairs. If no pair is out of order, the array is sorted and the algorithm stops.",
    "Shuffle the array: If an out-of-order pair exists, randomly rearrange the entire array.",
    "Check again: Repeat the check and shuffle until the array is sorted. There is no fixed bound on the number of shuffles. The demo limits attempts and can stop with the array still unsorted.",
  ],
};
