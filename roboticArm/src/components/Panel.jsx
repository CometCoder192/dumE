function Panel() {
  return (
    <div>
      <div className="panel-item">
        <h2>Grip</h2>
        <p>State: Open</p>
      </div>

      <div className="panel-item">
        <h2>Force</h2>
        <div className="bar">
          <div className="bar-fill" style={{ width: "40%" }}></div>
        </div>
      </div>

      <div className="panel-item">
        <h2>Command Log</h2>
        <ul>
          <li>Voice: "Pick object"</li>
          <li>Manual: "Rotate base"</li>
        </ul>
      </div>
    </div>
  );
}

export default Panel;