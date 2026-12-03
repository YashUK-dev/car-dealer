import "./PriceRangeSlider.css";

function PriceRangeSlider({
  min = 0,
  max = 5000000,
  step = 50000,
  minValue,
  maxValue,
  onMinChange,
  onMaxChange,
}) {
  const minPercent = ((minValue - min) / (max - min)) * 100;
  const maxPercent = ((maxValue - min) / (max - min)) * 100;

  return (
    <div className="price-range-slider">
      <div className="price-range-values">
        <div>
          <span>Minimum</span>
          <strong>₹{minValue.toLocaleString("en-IN")}</strong>
        </div>

        <div>
          <span>Maximum</span>
          <strong>₹{maxValue.toLocaleString("en-IN")}</strong>
        </div>
      </div>

      <div
        className="price-range-track"
        style={{
          "--range-start": `${minPercent}%`,
          "--range-end": `${maxPercent}%`,
        }}
      >
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={minValue}
          aria-label="Minimum price"
          onChange={(e) => {
            const value = Number(e.target.value);

            if (value < maxValue) {
              onMinChange(value);
            }
          }}
          className="price-range-input price-range-min"
        />

        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={maxValue}
          aria-label="Maximum price"
          onChange={(e) => {
            const value = Number(e.target.value);

            if (value > minValue) {
              onMaxChange(value);
            }
          }}
          className="price-range-input price-range-max"
        />
      </div>

      <div className="price-range-labels">
        <span>₹{min.toLocaleString("en-IN")}</span>
        <span>₹{max.toLocaleString("en-IN")}</span>
      </div>
    </div>
  );
}

export default PriceRangeSlider;
