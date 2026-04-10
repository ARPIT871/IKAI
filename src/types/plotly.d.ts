declare module "plotly.js-dist-min" {
  import Plotly from "plotly.js";
  export default Plotly;
}

declare module "react-plotly.js/factory" {
  import { ComponentType } from "react";
  function createPlotlyComponent(plotly: object): ComponentType<any>;
  export default createPlotlyComponent;
}
