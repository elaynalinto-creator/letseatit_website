interface DietaryMarkProps {
  isVeg: boolean;
  showLabel?: boolean;
}

export function DietaryMark({ isVeg, showLabel = false }: DietaryMarkProps) {
  const color = isVeg ? '#2C6B45' : '#9F3327';
  const label = isVeg ? 'Vegetarian' : 'Non-vegetarian';

  return (
    <span className="inline-flex items-center gap-1.5" aria-label={label} title={label}>
      <span
        className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border"
        style={{ borderColor: color }}
        aria-hidden="true"
      >
        <span
          className={isVeg ? 'h-1.5 w-1.5 rounded-full' : 'h-1.5 w-1.5 rotate-45 rounded-[1px]'}
          style={{ backgroundColor: color }}
        />
      </span>
      {showLabel && (
        <span className="text-xs font-medium text-[#5C5750]">{isVeg ? 'Veg' : 'Non-veg'}</span>
      )}
    </span>
  );
}
