import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

export default function NetworkGraph({ nodes = [], edges = [], onSelectNode }) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!svgRef.current) return;

    // Clear previous graph svg contents
    const svgElement = d3.select(svgRef.current);
    svgElement.selectAll('*').remove();

    const width = svgRef.current.clientWidth || 800;
    const height = 520;

    // Setup zoom container
    const svg = svgElement
      .attr('viewBox', [0, 0, width, height])
      .attr('width', '100%')
      .attr('height', height);

    const gContainer = svg.append('g').attr('class', 'graph-container');

    const zoom = d3.zoom()
      .scaleExtent([0.2, 4])
      .on('zoom', (event) => {
        gContainer.attr('transform', event.transform);
      });

    svg.call(zoom);

    if (nodes.length === 0) {
      gContainer.append('text')
        .attr('x', width / 2)
        .attr('y', height / 2)
        .attr('text-anchor', 'middle')
        .attr('fill', '#94a3b8')
        .attr('font-size', '16px')
        .text('No network nodes available. Add criminals to begin analysis.');
      return;
    }

    // Clone data for d3 simulation
    const nodesData = nodes.map((d) => ({ ...d }));
    const edgesData = edges.map((d) => ({
      ...d,
      source: d.source,
      target: d.target
    }));

    // Color scale for clusters
    const clusterColors = [
      '#3b82f6', // Blue
      '#10b981', // Emerald
      '#8b5cf6', // Purple
      '#f59e0b', // Amber
      '#06b6d4', // Cyan
      '#ec4899'  // Pink
    ];

    // Force simulation setup
    const simulation = d3.forceSimulation(nodesData)
      .force('link', d3.forceLink(edgesData).id((d) => d.id).distance(130))
      .force('charge', d3.forceManyBody().strength(-400))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(40));

    // Arrowhead marker definition
    svg.append('defs').append('marker')
      .attr('id', 'arrow')
      .attr('viewBox', '0 -5 10 10')
      .attr('refX', 28)
      .attr('refY', 0)
      .attr('markerWidth', 6)
      .attr('markerHeight', 6)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-5L10,0L0,5')
      .attr('fill', '#64748b');

    // Draw Links / Edges
    const link = gContainer.append('g')
      .attr('stroke-opacity', 0.6)
      .selectAll('line')
      .data(edgesData)
      .join('line')
      .attr('stroke-width', (d) => Math.max(2, (d.strength || 5) / 2))
      .attr('stroke', '#64748b')
      .attr('marker-end', 'url(#arrow)');

    // Link labels (Relationship type)
    const linkText = gContainer.append('g')
      .selectAll('text')
      .data(edgesData)
      .join('text')
      .text((d) => d.relationshipType || '')
      .attr('font-size', '10px')
      .attr('fill', '#94a3b8')
      .attr('text-anchor', 'middle')
      .attr('dy', -4);

    // Node Groups
    const node = gContainer.append('g')
      .selectAll('.node')
      .data(nodesData)
      .join('g')
      .attr('class', 'node')
      .style('cursor', 'pointer')
      .on('click', (event, d) => {
        if (onSelectNode) onSelectNode(d);
      })
      .call(
        d3.drag()
          .on('start', dragstarted)
          .on('drag', dragged)
          .on('end', dragended)
      );

    // Pulsing outer halo for RED suspicious / central nodes
    node.filter((d) => d.isSuspicious)
      .append('circle')
      .attr('r', 26)
      .attr('fill', 'none')
      .attr('stroke', '#ef4444')
      .attr('stroke-width', 3)
      .attr('stroke-dasharray', '4,2')
      .attr('opacity', 0.9);

    // Node Circle
    // Requirement highlight: Highlight suspicious nodes in RED vs regular nodes code run
    node.append('circle')
      .attr('r', (d) => (d.isSuspicious ? 20 : 16))
      .attr('fill', (d) => {
        if (d.isSuspicious) return '#ef4444'; // Red for Suspicious / High Centrality Nodes
        return clusterColors[d.cluster % clusterColors.length] || '#3b82f6';
      })
      .attr('stroke', (d) => (d.isSuspicious ? '#b91c1c' : '#1e293b'))
      .attr('stroke-width', 2.5);

    // Node Icon / Initials Text
    node.append('text')
      .text((d) => (d.name ? d.name.substring(0, 2).toUpperCase() : 'N'))
      .attr('text-anchor', 'middle')
      .attr('dy', 4)
      .attr('font-size', '11px')
      .attr('font-weight', 'bold')
      .attr('fill', '#ffffff');

    // Node Name & Role Labels
    node.append('text')
      .text((d) => d.name)
      .attr('x', 0)
      .attr('y', 34)
      .attr('text-anchor', 'middle')
      .attr('font-size', '12px')
      .attr('font-weight', '600')
      .attr('fill', (d) => (d.isSuspicious ? '#fca5a5' : '#e2e8f0'));

    node.append('text')
      .text((d) => `[${d.role || 'Member'}]`)
      .attr('x', 0)
      .attr('y', 48)
      .attr('text-anchor', 'middle')
      .attr('font-size', '10px')
      .attr('fill', '#94a3b8');

    // Simulation Ticks
    simulation.on('tick', () => {
      link
        .attr('x1', (d) => d.source.x)
        .attr('y1', (d) => d.source.y)
        .attr('x2', (d) => d.target.x)
        .attr('y2', (d) => d.target.y);

      linkText
        .attr('x', (d) => (d.source.x + d.target.x) / 2)
        .attr('y', (d) => (d.source.y + d.target.y) / 2);

      node.attr('transform', (d) => `translate(${d.x},${d.y})`);
    });

    // Drag handlers
    function dragstarted(event, d) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event, d) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event, d) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    return () => {
      simulation.stop();
    };
  }, [nodes, edges]);

  return (
    <div className="network-graph-container" style={{ position: 'relative', width: '100%' }}>
      <div className="graph-legend">
        <span className="legend-item"><span className="dot dot-red"></span> Suspicious / Central Node (RED)</span>
        <span className="legend-item"><span className="dot dot-cluster"></span> Cluster / Community Node</span>
      </div>
      <svg ref={svgRef} className="d3-graph-svg"></svg>
    </div>
  );
}
