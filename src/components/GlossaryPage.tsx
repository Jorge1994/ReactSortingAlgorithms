import { Link } from 'react-router-dom';

interface TechnicalTerm {
  term: string;
  definition: string;
  examples?: string[];
}

const technicalTerms: TechnicalTerm[] = [
  {
    term: "Stable Sorting Algorithm",
    definition: "A sorting algorithm is stable if it preserves the relative order of records with equal keys. When two elements have the same key value, a stable sort ensures that the element that appeared first in the original array will also appear first in the sorted array.",
    examples: [
      "If the class list starts in alphabetical order, a stable sort by grade keeps students with the same grade in alphabetical order",
      "Bubble Sort is stable because it only swaps adjacent elements when the left > right",
      "Selection Sort is not stable because it can move an element over other equal elements during swapping"
    ],
  },
  {
    term: "In-Place Sorting Algorithm",
    definition: "On this site, an in-place array sort rearranges elements within the input without a separate work or output array that grows with the input. The auxiliary-space column counts any recursion stack separately. Some texts reserve in-place for O(1) total auxiliary space.",
    examples: [
      "Bubble Sort is in-place because it only needs a few variables for swapping and loop control",
      "Selection Sort is in-place as it only requires variables to track the minimum element index",
      "The array-based Merge Sort shown here uses an O(n) merge buffer"
    ],
  },
  {
    term: "Big O Notation",
    definition: "Big O notation is a mathematical notation used to describe the upper bound of an algorithm's growth rate. It can bound best-case, worst-case or expected cost. Big Theta (Θ) gives a tight growth rate, up to constant factors.",
    examples: [
      "O(1) means that the cost is bounded by a constant independent of input size",
      "With Θ(n) linear growth, doubling the input roughly doubles the dominant cost",
      "With Θ(n²) quadratic growth, doubling the input roughly quadruples the dominant cost",
      "With Θ(log n) logarithmic growth, doubling the input adds roughly a constant amount of work",
      "Asymptotic bounds compare growth rates. Hardware and implementation details still affect measured runtime."
    ],
  },
  {
    term: "Time Complexity",
    definition: "Time complexity describes how the runtime of an algorithm grows relative to the size of the input (n). The analysis identifies the input size, the operations being counted and the case being analysed.",
    examples: [
      "O(1) - Constant time: accessing an array element",
      "O(n) - Linear time: searching through an unsorted array",
      "O(n²) - Quadratic time: nested loops processing each pair of elements",
      "O(log n) - Logarithmic time: binary search in a sorted array"
    ],
  },
  {
    term: "Auxiliary Space",
    definition: "This site reports memory used beyond the input array, including working buffers, separate output arrays and the recursion stack. The animation history is outside these algorithm bounds.",
    examples: [
      "O(1) - Constant space: using only a few variables regardless of input size",
      "O(n) - Linear space: creating an array or list proportional to input size",
      "O(log n) - Logarithmic space: recursion with Θ(log n) active calls and constant space per call"
    ],
  },
  {
    term: "Adaptive Algorithm",
    definition: "An adaptive sorting algorithm performs better (faster) when the input is already partially sorted. The benefit depends on the kind of existing order the algorithm can use.",
    examples: [
      "Bubble Sort with early termination is adaptive - it stops when no swaps are needed",
      "Insertion Sort is highly adaptive - nearly sorted arrays require fewer shifts",
      "Selection Sort is not adaptive - it always performs the same number of comparisons"
    ],
  },
  {
    term: "Comparison-Based Sorting",
    definition: "A comparison-based sorting algorithm sorts elements by comparing them using a comparison operator (like <, >, or =). The sorting decision is made based solely on the relative order determined by these comparisons.",
    examples: [
      "Bubble Sort compares adjacent elements to decide whether to swap",
      "Selection Sort compares elements to find the minimum",
      "Non-comparison sorts like Counting Sort use element values directly, not comparisons"
    ],
  },
  {
    term: "Online Algorithm",
    definition: "An online algorithm can process input data as it arrives, without needing to see the entire dataset beforehand. For these sorting examples, it can maintain an ordered prefix and incorporate each new element as it arrives.",
    examples: [
      "Insertion Sort is online - you can insert new elements into an already sorted portion",
      "Selection Sort is not online - it needs to scan the entire unsorted portion to find the minimum",
      "Useful for real-time data processing and streaming applications"
    ],
  },
  {
    term: "Best/Average/Worst Case Analysis",
    definition: "For inputs of a fixed size, the best case is the minimum cost and the worst case is the maximum. The average case is the expected cost under a stated input distribution and, for randomized algorithms, the relevant random choices.",
    examples: [
      "Bubble Sort: Best O(n) when already sorted, Worst O(n²) when reverse sorted",
      "Insertion Sort: Best O(n) for sorted arrays, Worst O(n²) for reverse sorted",
      "Selection Sort makes n(n−1)/2 comparisons for any input order. Its number of swaps can still vary."
    ],
  },
  {
    term: "Iterative vs Recursive Implementation",
    definition: "Iterative algorithms use loops to repeat operations, while recursive algorithms call themselves with smaller subproblems. Both approaches can solve the same problems but have different memory and performance characteristics.",
    examples: [
      "Iterative: Using for/while loops like in Bubble Sort and Selection Sort",
      "Recursive: The algorithm calls itself on smaller subproblems, such as index ranges in Merge Sort",
      "Iteration avoids recursive call frames. Its auxiliary space depends on the data structures it uses."
    ],
  }
];

export function GlossaryPage() {
  return (
    <main className="page-width reference-page">
      <header className="page-heading">
        <h1 className="page-title">Technical Glossary</h1>
        <p className="page-lede">Definitions and examples for the terms used in the visualizer and comparison table.</p>
      </header>

      <div className="glossary-grid">
        {technicalTerms.map(term => (
          <section className="panel glossary-card" key={term.term}>
            <h2>{term.term}</h2>
            <p>{term.definition}</p>
            {!!term.examples?.length && (
              <div className="glossary-examples">
                <h3 className="eyebrow">Examples</h3>
                <ul>{term.examples.map(example => <li key={example}>{example}</li>)}</ul>
              </div>
            )}
          </section>
        ))}
      </div>
      <section className="panel note-card glossary-note">
        <h2>Choosing an algorithm</h2>
        <p>Use a stable sort when items with equal keys must keep their original order. When memory is limited, compare auxiliary space as well as time complexity.</p>
        <Link className="text-link" to="/comparison">Open the comparison table <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}
