import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { algorithmRegistry, type AlgorithmKey } from '../algorithms/registry';
import { algorithmInfoRegistry } from '../algorithms/infoRegistry';
import { getAlgorithmIcon } from '../utils/algorithmIcons';
import { Footer } from './Footer';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export function ComparisonPage() {
  const algorithms = Object.keys(algorithmRegistry) as AlgorithmKey[];

  const getComplexityColor = (complexity: string) => {
    switch (complexity.replace(/^Θ/, 'O').replace(/\s/g, '')) {
      case 'O(1)':
      case 'O(logn)':
        return 'text-emerald-400 bg-emerald-900/20';
      case 'O(n)':
      case 'O(d×n)':
        return 'text-green-400 bg-green-900/20';
      case 'O(nlogn)':
      case 'O(nlog²n)':
      case 'O(nlog^2n)':
        return 'text-blue-400 bg-blue-900/20';
      case 'O(n²)':
      case 'O(n^2)':
      case 'O(n²+k)':
        return 'text-yellow-400 bg-yellow-900/20';
      case 'O(2^n)':
      case 'O(n^log₁.₅(3))':
      case 'O(n·n!)':
      case 'Unbounded':
        return 'text-red-400 bg-red-900/20';
      default:
        return 'text-slate-400 bg-slate-900/20';
    }
  };

  const getBooleanColor = (value: boolean, isGoodWhenTrue: boolean = true) => {
    if ((value && isGoodWhenTrue) || (!value && !isGoodWhenTrue)) {
      return 'text-green-400 bg-green-900/20';
    }
    return 'text-red-400 bg-red-900/20';
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="relative py-20 px-6 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-20 w-64 h-64 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-20 w-80 h-80 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-6xl mx-auto text-center">
          <motion.div
            initial="initial"
            animate="animate"
            variants={fadeInUp}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-3 px-6 py-3 bg-slate-800/80 backdrop-blur-sm border border-slate-600 hover:border-slate-500 rounded-xl text-slate-300 hover:text-white transition-all duration-300 hover:scale-105 hover:bg-slate-700/80 shadow-lg hover:shadow-xl mb-8"
            >
              <span className="text-2xl font-bold">←</span>
              <span className="font-medium">Back to Home</span>
            </Link>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-8 py-2 bg-gradient-to-r from-purple-400 via-blue-400 to-teal-400 bg-clip-text text-transparent leading-tight">
              Algorithm Comparison
            </h1>
            
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Comprehensive analysis and comparison of sorting algorithm performance characteristics, 
              complexity, and practical applications
            </p>
          </motion.div>
        </div>
      </header>

      {/* Comparison Table */}
      <section className="py-16 px-6">
        <div className="max-w-[95vw] mx-auto">
          <motion.div
            className="bg-slate-800 rounded-2xl overflow-hidden shadow-2xl border border-slate-700"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-slate-700 to-slate-600">
                  <tr>
                    <th rowSpan={2} className="px-6 py-4 text-center font-bold text-slate-200 border-b border-slate-600 align-middle">
                      Algorithm
                    </th>
                    <th colSpan={3} className="px-4 py-2 text-center font-bold text-slate-200 border-b border-slate-600">
                      Time Complexity
                    </th>
                    <th colSpan={3} className="px-4 py-2 text-center font-bold text-slate-200 border-b border-slate-600">
                      Auxiliary Space
                    </th>
                    <th rowSpan={2} className="px-3 py-4 text-center font-bold text-slate-200 border-b border-slate-600 align-middle">
                      In-Place
                    </th>
                    <th rowSpan={2} className="px-3 py-4 text-center font-bold text-slate-200 border-b border-slate-600 align-middle">
                      Stable
                    </th>
                    <th rowSpan={2} className="px-3 py-4 text-center font-bold text-slate-200 border-b border-slate-600 align-middle">
                      Adaptive
                    </th>
                    <th rowSpan={2} className="px-3 py-4 text-center font-bold text-slate-200 border-b border-slate-600 align-middle">
                      Online
                    </th>
                  </tr>
                  <tr>
                    <th className="px-4 py-2 text-center font-bold text-slate-200 border-b border-slate-600">
                      <span className="text-xs text-slate-300 font-normal">Best</span>
                    </th>
                    <th className="px-4 py-2 text-center font-bold text-slate-200 border-b border-slate-600">
                      <span className="text-xs text-slate-300 font-normal">Average</span>
                    </th>
                    <th className="px-4 py-2 text-center font-bold text-slate-200 border-b border-slate-600">
                      <span className="text-xs text-slate-300 font-normal">Worst</span>
                    </th>
                    <th className="px-4 py-2 text-center font-bold text-slate-200 border-b border-slate-600">
                      <span className="text-xs text-slate-300 font-normal">Best</span>
                    </th>
                    <th className="px-4 py-2 text-center font-bold text-slate-200 border-b border-slate-600">
                      <span className="text-xs text-slate-300 font-normal">Average</span>
                    </th>
                    <th className="px-4 py-2 text-center font-bold text-slate-200 border-b border-slate-600">
                      <span className="text-xs text-slate-300 font-normal">Worst</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {algorithms.map((algorithm, index) => {
                    const info = algorithmInfoRegistry[algorithm];
                    const { complexity } = info;
                    
                    return (
                      <motion.tr
                        key={algorithm}
                        className="border-b border-slate-700 hover:bg-slate-700/50 transition-colors duration-200"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                      >
                        <td className="px-6 py-4 text-center">
                          <div className="flex items-center justify-center gap-3">
                            <span className="text-2xl">{getAlgorithmIcon(algorithm)}</span>
                            <span className="font-semibold text-slate-200">
                              {algorithmRegistry[algorithm].name}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-sm font-mono ${getComplexityColor(complexity.time.best)}`}>
                            {complexity.time.best}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-sm font-mono ${getComplexityColor(complexity.time.average)}`}>
                            {complexity.time.average}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-sm font-mono ${getComplexityColor(complexity.time.worst)}`}>
                            {complexity.time.worst}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-sm font-mono ${getComplexityColor(complexity.space.best)}`}>
                            {complexity.space.best}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-sm font-mono ${getComplexityColor(complexity.space.average)}`}>
                            {complexity.space.average}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-sm font-mono ${getComplexityColor(complexity.space.worst)}`}>
                            {complexity.space.worst}
                          </span>
                        </td>
                        <td className="px-2 py-4 text-center">
                          <span className={`px-2 py-1 rounded-full text-sm font-semibold whitespace-nowrap ${getBooleanColor(info?.inPlace || false, true)}`}>
                            {info?.inPlace ? '✓ Yes' : '✗ No'}
                          </span>
                        </td>
                        <td className="px-2 py-4 text-center">
                          <span className={`px-2 py-1 rounded-full text-sm font-semibold whitespace-nowrap ${getBooleanColor(info?.stable || false, true)}`}>
                            {info?.stable ? '✓ Yes' : '✗ No'}
                          </span>
                        </td>
                        <td className="px-2 py-4 text-center">
                          <span className={`px-2 py-1 rounded-full text-sm font-semibold whitespace-nowrap ${getBooleanColor(info.adaptive ?? false, true)}`}>
                            {info.adaptive ? '✓ Yes' : '✗ No'}
                          </span>
                        </td>
                        <td className="px-2 py-4 text-center">
                          <span className={`px-2 py-1 rounded-full text-sm font-semibold whitespace-nowrap ${getBooleanColor(info?.online || false, true)}`}>
                            {info?.online ? '✓ Yes' : '✗ No'}
                          </span>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Complexity and Notation Reference Guide */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="bg-slate-800 rounded-2xl p-8 border border-slate-700"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h3 className="text-2xl font-bold mb-6 text-center text-slate-200">
              Complexity & Notation Reference Guide
            </h3>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h4 className="text-lg font-semibold mb-4 text-slate-300">Time Complexity</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-mono ${getComplexityColor('O(1)')}`}>
                      O(1)
                    </span>
                    <span className="text-slate-400 text-sm">Constant bound</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-mono ${getComplexityColor('O(n)')}`}>
                      O(n)
                    </span>
                    <span className="text-slate-400 text-sm">Linear growth</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-mono ${getComplexityColor('O(n log n)')}`}>
                      O(n log n)
                    </span>
                    <span className="text-slate-400 text-sm">Linearithmic growth</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-mono ${getComplexityColor('O(n²)')}`}>
                      O(n²)
                    </span>
                    <span className="text-slate-400 text-sm">Quadratic growth</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-mono ${getComplexityColor('O(2^n)')}`}>
                      O(2^n)
                    </span>
                    <span className="text-slate-400 text-sm">Exponential growth</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-4 text-slate-300">Algorithm Properties</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-1 rounded-full text-sm font-semibold whitespace-nowrap ${getBooleanColor(true, true)}`}>
                      ✓ In-Place
                    </span>
                    <span className="text-slate-400 text-sm">Reorders the input without a separate growing array. Stack space is reported separately.</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-1 rounded-full text-sm font-semibold whitespace-nowrap ${getBooleanColor(true, true)}`}>
                      ✓ Stable
                    </span>
                    <span className="text-slate-400 text-sm">Preserves relative order of records with equal keys</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-1 rounded-full text-sm font-semibold whitespace-nowrap ${getBooleanColor(true, true)}`}>
                      ✓ Adaptive
                    </span>
                    <span className="text-slate-400 text-sm">Performs better on partially sorted data</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-1 rounded-full text-sm font-semibold whitespace-nowrap ${getBooleanColor(true, true)}`}>
                      ✓ Online
                    </span>
                    <span className="text-slate-400 text-sm">Can maintain an ordered prefix while receiving new elements</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold mb-4 text-slate-300">Notation</h4>
                <div className="space-y-3">
                  <div className="text-slate-400 text-sm">
                    <p className="mb-3 text-slate-400 text-sm">Symbols used in complexity notation:</p>
                    <ul className="space-y-2">
                      <li className="text-slate-400 text-sm">
                        <span className="font-semibold text-slate-200">n</span>: Number of elements in the array
                      </li>
                      <li className="text-slate-400 text-sm">
                        <span className="font-semibold text-slate-200">d</span>: Number of digits in the largest key for Radix Sort. With fixed d and base, time is linear in n.
                      </li>
                      <li className="text-slate-400 text-sm">
                        <span className="font-semibold text-slate-200">k</span>: Counting Sort: full integer range (max − min + 1), including absent values. Bucket Sort: number of buckets.
                      </li>
                      <li className="text-slate-400 text-sm"><span className="font-semibold text-slate-200">b</span>: Radix Sort base. Decimal digits use b = 10.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-slate-700 rounded-lg">
              <p className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-slate-200">Note:</strong> The choice of sorting algorithm depends on 
                data size, memory constraints and stability requirements. These bounds describe the reference algorithms. The visualizer adds work and memory to record each step.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
