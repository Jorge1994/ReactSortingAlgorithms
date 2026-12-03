interface CombinedControlsProps {
  // Array Controls props
  onGenerateArray: (type: 'random' | 'nearly-sorted' | 'reverse') => void;
  arraySize: number;
  onArraySizeChange: (size: number) => void;
  minSize: number;
  maxSize: number;
  allowedSizes?: readonly number[];
  
  // Animation Controls props
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onReset: () => void;
  isPlaying: boolean;
  isCompleted: boolean;
  canPlayNext: boolean;
  canPlayPrev: boolean;
  animationSpeed: number;
  onSpeedChange: (speed: number) => void;
}

export function CombinedControls({
  onGenerateArray,
  arraySize,
  onArraySizeChange,
  minSize,
  maxSize,
  allowedSizes,
  onPlay,
  onPause,
  onNext,
  onPrev,
  onReset,
  isPlaying,
  isCompleted,
  canPlayNext,
  canPlayPrev,
  animationSpeed,
  onSpeedChange
}: CombinedControlsProps) {
  // Calculate progress percentages for sliders
  const arraySizeProgress = ((arraySize - minSize) / (maxSize - minSize)) * 100;
  const speedProgress = ((animationSpeed - 50) / (2000 - 50)) * 100;
  const playbackLabel = isPlaying ? 'Pause animation' : isCompleted ? 'Replay animation' : 'Play animation';

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/20 shadow-lg">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Array Controls Section */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="w-2 h-2 bg-amber-400 rounded-full"></span>
            Array Configuration
          </h3>
          
          {/* Array Size Control */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="array-size" className="text-sm font-medium text-white flex items-center gap-2">
                <span className="text-base">📏</span>
                Array Size
              </label>
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-lg">
                <span className="text-sm font-mono text-slate-200">{arraySize} elements</span>
              </div>
            </div>
            {allowedSizes ? (
              <select
                id="array-size"
                value={arraySize}
                onChange={(event) => onArraySizeChange(Number(event.target.value))}
                className="w-full rounded-lg border border-slate-500 bg-slate-800 px-3 py-2 text-sm text-white"
              >
                {allowedSizes.map(size => <option key={size} value={size}>{size}</option>)}
              </select>
            ) : (
              <div className="relative pb-2">
                <input
                  id="array-size"
                  type="range"
                  min={minSize}
                  max={maxSize}
                  value={arraySize}
                  onChange={(event) => onArraySizeChange(Number(event.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${arraySizeProgress}%, #e2e8f0 ${arraySizeProgress}%, #e2e8f0 100%)`
                  }}
                />
                <div className="flex justify-between text-xs text-slate-300 mt-1">
                  <span>{minSize}</span>
                  <span>{maxSize}</span>
                </div>
              </div>
            )}
          </div>

          {/* Array Generation Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => onGenerateArray('random')}
              className="group relative overflow-hidden bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-3 hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-blue-500/25"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex flex-col items-center gap-1">
                <span className="text-xl">🎲</span>
                <span className="font-medium text-sm">Random</span>
                <span className="text-xs opacity-80">Shuffled elements</span>
              </div>
            </button>
            
            <button
              onClick={() => onGenerateArray('nearly-sorted')}
              className="group relative overflow-hidden bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl p-3 hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-emerald-500/25"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex flex-col items-center gap-1">
                <span className="text-xl">📈</span>
                <span className="font-medium text-sm">Nearly Sorted</span>
                <span className="text-xs opacity-80">Almost in order</span>
              </div>
            </button>
            
            <button
              onClick={() => onGenerateArray('reverse')}
              className="group relative overflow-hidden bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-xl p-3 hover:from-rose-600 hover:to-rose-700 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-rose-500/25"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex flex-col items-center gap-1">
                <span className="text-xl">📉</span>
                <span className="font-medium text-sm">Reverse</span>
                <span className="text-xs opacity-80">Descending order</span>
              </div>
            </button>
          </div>

        </div>

        {/* Animation Controls Section */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
            Animation Controls
          </h3>
          {/* Speed Control */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="animation-speed" className="text-sm font-medium text-white flex items-center gap-2">
                <span className="text-base" aria-hidden="true">⚡</span>
                Animation Speed
              </label>
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-lg">
                <span className="text-sm font-mono text-slate-200">{animationSpeed} ms</span>
              </div>
            </div>
            <div className="relative pb-2">
              <input
                id="animation-speed"
                type="range"
                min="50"
                max="2000"
                step="50"
                value={animationSpeed}
                onChange={(e) => onSpeedChange(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${speedProgress}%, #e2e8f0 ${speedProgress}%, #e2e8f0 100%)`
                }}
              />
              <div className="relative flex text-xs text-slate-300 mt-1">
                <span style={{ position: 'absolute', left: '0%', transform: 'translateX(0%)' }}>Fast</span>
                <span style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>Medium</span>
                <span style={{ position: 'absolute', left: '100%', transform: 'translateX(-100%)' }}>Slow</span>
              </div>
            </div>
          </div>

          {/* Main Controls */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={onPrev}
                aria-label="Previous step"
                title="Previous step"
                disabled={!canPlayPrev}
                className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#1a1a1a] backdrop-blur-sm border border-transparent text-slate-300 hover:text-white hover:border-white/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
              >
                <span className="text-xl">⏮️</span>
              </button>
              
              <button
                onClick={isPlaying ? onPause : onPlay}
                aria-label={playbackLabel}
                title={playbackLabel}
                className="flex items-center justify-center w-14 h-14 rounded-lg border border-transparent bg-[#1a1a1a] hover:border-blue-400 text-white transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
              >
                <span className="text-2xl">{isPlaying ? '⏸️' : '▶️'}</span>
              </button>
              
              <button
                onClick={onNext}
                aria-label="Next step"
                title="Next step"
                disabled={!canPlayNext}
                className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#1a1a1a] backdrop-blur-sm border border-transparent text-slate-300 hover:text-white hover:border-white/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
              >
                <span className="text-xl">⏭️</span>
              </button>
              
              <div className="w-px h-8 bg-white/20 mx-2"></div>
              
              <button
                onClick={onReset}
                aria-label="Reset animation"
                title="Reset animation"
                className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#1a1a1a] backdrop-blur-sm border border-transparent text-orange-400 hover:text-orange-300 hover:border-orange-400/30 transition-all duration-200"
              >
                <span className="text-xl">🔄</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
