interface CombinedControlsProps {
  onGenerateArray: (type: 'random' | 'nearly-sorted' | 'reverse') => void;
  arraySize: number;
  onArraySizeChange: (size: number) => void;
  minSize: number;
  maxSize: number;
  allowedSizes?: readonly number[];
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

const inputOrders = [
  { key: 'random', label: 'Random' },
  { key: 'nearly-sorted', label: 'Nearly sorted' },
  { key: 'reverse', label: 'Reverse' },
] as const;

const iconPaths = {
  previous: 'M6 5v14m12-13L8 12l10 6V6Z',
  play: 'M8 5v14l11-7L8 5Z',
  pause: 'M9 5v14m6-14v14',
  next: 'M18 5v14M6 6l10 6-10 6V6Z',
  reset: 'M4 11a8 8 0 1 1 2 6m-2-6V5m0 6h6',
};

export function CombinedControls({
  onGenerateArray, arraySize, onArraySizeChange, minSize, maxSize, allowedSizes,
  onPlay, onPause, onNext, onPrev, onReset, isPlaying, isCompleted,
  canPlayNext, canPlayPrev, animationSpeed, onSpeedChange,
}: CombinedControlsProps) {
  const commands = [
    { icon: 'previous', label: 'Previous step', action: onPrev, disabled: !canPlayPrev },
    { icon: isPlaying ? 'pause' : 'play', label: isPlaying ? 'Pause animation' : isCompleted ? 'Replay animation' : 'Play animation', action: isPlaying ? onPause : onPlay },
    { icon: 'next', label: 'Next step', action: onNext, disabled: !canPlayNext },
    { icon: 'reset', label: 'Reset animation', action: onReset },
  ] as const;

  return (
    <div className="workbench-controls panel">
      <fieldset>
        <legend>Array configuration</legend>
        <div className="control-readout">
          <label htmlFor="array-size">Array Size</label>
          <span>{arraySize} elements</span>
        </div>
        {allowedSizes ? (
          <select id="array-size" className="ui-select" value={arraySize} onChange={event => onArraySizeChange(Number(event.target.value))}>
            {allowedSizes.map(size => <option key={size} value={size}>{size}</option>)}
          </select>
        ) : (
          <input id="array-size" type="range" min={minSize} max={maxSize} value={arraySize}
            onChange={event => onArraySizeChange(Number(event.target.value))} />
        )}
        <div className="order-buttons" role="group" aria-label="Generate an array">
          {inputOrders.map(order => (
            <button type="button" className="ui-button" key={order.key} onClick={() => onGenerateArray(order.key)}>{order.label}</button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Playback</legend>
        <div className="control-readout">
          <label htmlFor="animation-speed">Animation Speed</label>
          <span>{animationSpeed} ms</span>
        </div>
        <input id="animation-speed" type="range" min={50} max={2000} step={50} value={animationSpeed}
          onChange={event => onSpeedChange(Number(event.target.value))} />
        <div className="range-labels"><span>Faster</span><span>Slower</span></div>
        <div className="playback-buttons">
          {commands.map((command, index) => (
            <button type="button" key={index} className={index === 1 ? 'ui-button ui-primary' : 'ui-button'}
              aria-label={command.label} title={command.label} onClick={command.action}
              disabled={'disabled' in command && command.disabled}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d={iconPaths[command.icon]} />
              </svg>
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
