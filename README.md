# Sorting Algorithm Visualizer

A React-based interactive web application that visualizes sorting algorithms through animated color-coded bars, making it easy to understand how different sorting algorithms work step by step.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 🎯 Features

### Visual Learning
- **Proportional bars**: Each number represented by a bar with height proportional to its value
- **Color-coded operations**:
  - 🔵 **Blue**: Elements being compared
  - 🔴 **Red**: Elements being swapped/moved
  - 🟢 **Green**: Elements in final sorted position
  - ⚪ **Gray**: Unprocessed elements

### Supported Algorithms (21 Total)
- **Simple Algorithms**: Bubble Sort, Selection Sort, Insertion Sort, Gnome Sort
- **Advanced Algorithms**: Merge Sort, Quick Sort, Heap Sort, Shell Sort, Tim Sort, Introsort
- **Specialized Algorithms**: Bucket Sort, Counting Sort, Radix Sort
- **Cocktail Variants**: Cocktail Sort, Odd-Even Sort, Comb Sort
- **Exotic Algorithms**: Bogo Sort, Bitonic Sort, Stooge Sort, Pancake Sort, Cycle Sort

### Interactive Controls
- Play, pause, replay and reset
- Step-by-step execution
- Adjustable animation speed
- Adjustable array size with limits for each algorithm
- Random array generation

### Educational Content
- Detailed algorithm descriptions
- Time and space complexity analysis
- Code implementations in multiple languages
- Advantages, disadvantages, and use cases
- Algorithm comparison tables

## 🚀 Quick Start

### Prerequisites
- Node.js 22.12 or later is recommended. Node.js 20.19+ on the 20.x line is also supported.
- npm, included with Node.js

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Sorting
   ```

2. **Install dependencies**
   ```bash
   npm ci
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Build for Production
```bash
npm run build
npm run preview  # Preview production build
```

Publish the contents of `dist/`. For a site hosted under a path such as `/sorting/`, build with `npm run build -- --base /sorting/`. Configure the host to serve directory indexes and to use `404.html` for missing URLs. The build includes an index for each published route and uses the selected base path for assets and links.

### Checks

```bash
npm run lint
npm test
npx playwright install
npm run test:e2e
```

The browser suite uses Chromium, Firefox and WebKit to test a production build served from a subdirectory. GitHub Actions runs lint, unit tests, the production build and the browser suite.

## 🏗️ Project Structure

```
src/
├── algorithms/          # Algorithm implementations and info
│   ├── core/           # Pure algorithm logic (generates SortSteps)
│   ├── info/           # Educational content and metadata
│   ├── registry.ts     # Algorithm implementation registry
│   └── infoRegistry.ts # Algorithm information registry
├── components/         # React UI components
│   ├── *Visualizer.tsx # Algorithm-specific visualizers
│   ├── ArrayVisualizer.tsx # Standard array visualization
│   └── ...
├── data/              # Implementation examples and configurations
├── hooks/             # Custom React hooks for animations
├── types/             # TypeScript type definitions
└── utils/             # Helper functions and utilities
```

## 🎨 Architecture

The project follows a **clean separation architecture**:

- **Algorithm Core**: Pure functions that generate visualization steps
- **UI Components**: Handle visualization and user interaction
- **Animation Engine**: Bridges algorithm steps to UI rendering
- **Registry System**: Centralized algorithm management

This design ensures:
- ✅ **Modularity**: Easy to add new algorithms
- ✅ **Testability**: Pure functions for algorithm logic
- ✅ **Maintainability**: Separation of concerns
- ✅ **Type Safety**: Full TypeScript integration

## 📚 Documentation

- **[CONTRIBUTING.md](docs/CONTRIBUTING.md)** - Guide for adding new algorithms
- **[ARCHITECTURE.md](docs/ARCHITECTURE.md)** - Detailed technical architecture
- **[src/algorithms/README.md](src/algorithms/README.md)** - Algorithm system overview

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](docs/CONTRIBUTING.md) for:
- How to add new sorting algorithms
- Code style guidelines
- Development workflow
- Testing requirements

### Quick Algorithm Addition
1. Implement in `src/algorithms/core/`
2. Add information in `src/algorithms/info/`
3. Register in both registries
4. Add code examples in `src/data/`

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Animation**: CSS and the Web Animations API
- **Routing**: React Router
- **Build Tool**: Vite
- **Code Quality**: ESLint, Node.js test runner and Playwright

## 📊 Supported Algorithms (21 Total)

| Algorithm | Time Complexity | Space | Stable | Visualizer | Type |
|-----------|----------------|-------|--------|------------|------|
| Bubble Sort | O(n²) | O(1) | ✅ | Standard | Simple |
| Selection Sort | O(n²) | O(1) | ❌ | Standard | Simple |
| Insertion Sort | O(n²) | O(1) | ✅ | Standard | Simple |
| Gnome Sort | O(n²) | O(1) | ✅ | Standard | Simple |
| Merge Sort | O(n log n) | O(n) | ✅ | Standard | Advanced |
| Quick Sort | O(n log n) | O(log n) | ❌ | Standard | Advanced |
| Heap Sort | O(n log n) | O(1) | ❌ | Standard | Advanced |
| Shell Sort | O(n²) worst case with halving gaps | O(1) | ❌ | Standard | Advanced |
| Tim Sort | O(n log n) | O(n) | ✅ | Standard | Advanced |
| Introsort | O(n log n) | O(log n) | ❌ | Standard | Hybrid |
| Counting Sort | O(n + k) | O(n + k) | ✅ | Specialized | Non-comparison |
| Radix Sort | O(d(n + b)) | O(n + b) | ✅ | Specialized | Non-comparison |
| Bucket Sort | O(n + k) | O(n) | ✅ | Specialized | Distribution |
| Cocktail Sort | O(n²) | O(1) | ✅ | Standard | Variant |
| Odd-Even Sort | O(n²) | O(1) | ✅ | Standard | Parallel |
| Comb Sort | O(n²) | O(1) | ❌ | Standard | Variant |
| Bogo Sort | O((n+1)!) | O(1) | ❌ | Standard | Probabilistic |
| Bitonic Sort | O(n log²n) | O(log²n) | ❌ | Standard | Network |
| Stooge Sort | O(n^2.7) | O(n) | ❌ | Standard | Recursive |
| Pancake Sort | O(n²) | O(1) | ❌ | Standard | Restricted |
| Cycle Sort | O(n²) | O(1) | ❌ | Standard | In-place |

## 📖 Educational Use

This tool is designed for:
- Computer Science students learning sorting algorithms
- Educators teaching algorithm analysis
- Self-learners exploring data structures and algorithms
- Anyone curious about how sorting works under the hood

## 📄 License

This project is open source. See [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- Algorithm implementations based on standard computer science literature
- Color scheme inspired by educational visualization principles
- Built with modern React ecosystem best practices
