import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Prism from 'prismjs';
// Import CSS for syntax highlighting - using a better dark theme
import 'prismjs/themes/prism-tomorrow.css';
// Import language support
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-java';
import type { AlgorithmImplementation } from '../types/implementations';

Prism.manual = true;

interface CodeTabsProps {
  examples: AlgorithmImplementation[];
}

export function CodeTabs({ examples }: CodeTabsProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [copyFeedback, setCopyFeedback] = useState<{ tab: number; status: 'copied' | 'failed' }>();
  const copyRequest = useRef(0);
  const copyTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => {
    copyRequest.current++;
    clearTimeout(copyTimeout.current);
  }, []);

  // Format language display (Title casing and special cases)
  const formatLanguageDisplay = (language: string | undefined): string => {
    if (!language) return '';
    const l = language.trim().toLowerCase();
    switch (l) {
      case 'javascript':
      case 'js':
        return 'JavaScript';
      case 'typescript':
      case 'ts':
        return 'TypeScript';
      case 'python':
        return 'Python';
      case 'java':
        return 'Java';
      case 'c++':
      case 'cpp':
        return 'C++';
      case 'c#':
      case 'csharp':
        return 'C#';
      case 'ruby':
        return 'Ruby';
      case 'go':
        return 'Go';
      case 'rust':
        return 'Rust';
      default:
        return language.charAt(0).toUpperCase() + language.slice(1);
    }
  };

  const getLanguageIcon = (language: string): ReactNode => {
    const filename = language.toLowerCase() === 'javascript' ? 'js' : language.toLowerCase();
    return <img src={`${import.meta.env.BASE_URL}icons/languages/${filename}.png`} alt="" className="w-5 h-5 object-contain" />;
  };

  const copyToClipboard = async (text: string, tab: number) => {
    const currentRequest = ++copyRequest.current;
    clearTimeout(copyTimeout.current);
    setCopyFeedback(undefined);
    try {
      await navigator.clipboard.writeText(text);
      if (currentRequest !== copyRequest.current) return;
      setCopyFeedback({ tab, status: 'copied' });
      copyTimeout.current = setTimeout(() => setCopyFeedback(undefined), 2000);
    } catch {
      if (currentRequest === copyRequest.current) setCopyFeedback({ tab, status: 'failed' });
    }
  };

  const copyStatus = copyFeedback?.tab === activeTab ? copyFeedback.status : undefined;
  const { code = '', language = 'text' } = examples[activeTab] ?? {};
  const prismLanguage = language.toLowerCase();
  const grammar = Prism.languages[prismLanguage];
  const highlightedCode = useMemo(
    () => grammar ? Prism.highlight(code, grammar, prismLanguage) : undefined,
    [code, grammar, prismLanguage],
  );

  return (
    <div className="w-full">
      {/* Tab Headers */}
      <div className="bg-slate-800 border-b border-slate-700">
        <div className="flex flex-wrap items-center justify-between gap-2 p-2">
          <div className="flex min-w-0 flex-wrap gap-y-1">
            {examples.map((example, index) => (
              <button
                key={example.language}
                type="button"
                aria-pressed={activeTab === index}
                onClick={() => setActiveTab(index)}
                className={`relative flex items-center gap-2 px-2 py-2 text-sm sm:px-4 font-medium transition-all duration-200 whitespace-nowrap ${
                  activeTab === index
                    ? 'text-orange-400 bg-slate-700 border-b-2 border-orange-400'
                    : 'text-slate-300 hover:text-slate-200 hover:bg-slate-700/50 border-b-2 border-transparent'
                }`}
              >
                {getLanguageIcon(example.language)}
                <span>{formatLanguageDisplay(example.language)}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => copyToClipboard(code, activeTab)}
            className={`flex shrink-0 items-center gap-2 px-3 py-1.5 text-xs font-medium rounded transition-all duration-200 ${
              copyStatus === 'copied'
                ? 'text-green-400 bg-green-500/10 border border-green-500/20'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700 border border-slate-600'
            }`}
          >
            {copyStatus === 'copied' ? (
              <>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Copied
              </>
            ) : (
              <>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy
              </>
            )}
          </button>
        </div>
        <p role="status" className={copyStatus === 'failed' ? 'px-4 pb-2 text-sm text-amber-200' : 'sr-only'}>
          {copyStatus === 'failed' ? 'Could not copy the code. Select and copy the text manually.' : copyStatus === 'copied' ? 'Code copied.' : ''}
        </p>
      </div>

      {/* Code Content - direct display without header */}
      <div className="bg-slate-900">
        <pre className={`language-${prismLanguage} m-0 p-4 overflow-x-auto text-sm leading-relaxed`}>
          {highlightedCode === undefined ? (
            <code className={`language-${prismLanguage}`}>{code}</code>
          ) : (
            <code className={`language-${prismLanguage}`} dangerouslySetInnerHTML={{ __html: highlightedCode }} />
          )}
        </pre>
      </div>
    </div>
  );
}
