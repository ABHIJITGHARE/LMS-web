const ProgressBar = ({ value = 0, showLabel = true }) => (
  <div className="progress-wrap">
    <div className="progress-track">
      <div className="progress-fill" style={{ width: `${value}%` }}></div>
    </div>
    {showLabel && <span className="progress-label">{value}%</span>}
  </div>
);
export default ProgressBar;
