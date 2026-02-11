import React from "react";
import Plot from "react-plotly.js";

const ChartMessage = ({ plotly }) => {
  // const plotData = typeof plotly === 'string' ? JSON.parse(plotly) : plotly;
  if (!plotly || !plotly.data) return null;
  // const { data, title, x_axis, y_axis } = plotly;
  return (
    <div className="chart-wrapper" style={{ margin: "15px 0", width: "100%" }}>
      <Plot
        data={plotly.data}
        layout={{
          ...plotly.layout,
          autosize: true,
          margin: { t: 40, b: 40, l: 40, r: 10 },
          paper_bgcolor: "white",
          plot_bgcolor: "white",
        }}
        useResizeHandler={true}
        style={{ width: "100%", height: "300px" }}
        config={{responsive: true, displayModeBar: false }}
      />
    </div>  
  );
};

export default ChartMessage;