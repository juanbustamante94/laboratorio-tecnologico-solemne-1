import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";
import data from './data.json' with {type : 'json'};


const width = 1000;
const height = 600;
const color = d3.scaleOrdinal(d3.schemeCategory10);


const pie = d3.pie()
  .sort(null)
  .value(d => d.properties.consumo_anual_kg_per_capita); 


const arcs = pie(data.features);


const arc = d3.arc()
  .innerRadius(0)
  .outerRadius(Math.min(width, height) / 2 - 1);

const labelArc = d3.arc()
  .innerRadius(arc.outerRadius()() * 0.8)
  .outerRadius(arc.outerRadius()() * 0.8);

const svg = d3.select("svg")
  .attr("width", width)
  .attr("height", height);

const g = svg.select('.chart')
  .attr("transform", `translate(${width / 2},${height / 2})`);


g.selectAll("path")
  .data(arcs)
  .join("path") 
  .attr("d", arc)
  .attr("fill", d => color(d.data.properties.region)); 


g.selectAll("text")
  .data(arcs)
  .join("text")
  .attr("transform", d => `translate(${labelArc.centroid(d)})`)
  .attr("text-anchor", "middle")
  .style("font-size", "10px")
  .text(d => `${d.data.properties.region}: ${(d.data.properties.consumo_anual_kg_per_capita / d3.sum(data.features, f => f.properties.consumo_anual_kg_per_capita) * 100).toFixed(1)}%`);
