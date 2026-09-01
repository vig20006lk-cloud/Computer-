import React from 'react';
import NetworkGraph from './NetworkGraph';
import CriminalForm from './CriminalForm';
import RelationshipForm from './RelationshipForm';
import { ShieldAlert, Users, GitMerge, Layers, Trash2, Activity } from 'lucide-react';

export default function Dashboard({
  nodes = [],
  edges = [],
  summary = {},
  selectedNode,
  setSelectedNode,
  onAddCriminal,
  onAddRelationship,
  onDeleteCriminal,
  onDeleteRelationship
}) {
  return (
    <div className="dashboard-layout">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-brand">
          <ShieldAlert className="icon-red" size={32} />
          <div>
            <h1>Real-Time AI Criminal Network Analysis System</h1>
            <p className="subtitle">Intelligence & Graph Analysis Powered by NetworkX AI & Socket.io</p>
          </div>
        </div>
        <div className="connection-badge">
          <span className="live-dot"></span> LIVE REAL-TIME FEED
        </div>
      </header>

      {/* Summary Analytics Metrics */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon blue"><Users size={24} /></div>
          <div>
            <div className="metric-value">{summary.totalNodes || 0}</div>
            <div className="metric-label">Total Criminal Nodes</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon purple"><GitMerge size={24} /></div>
          <div>
            <div className="metric-value">{summary.totalEdges || 0}</div>
            <div className="metric-label">Relationships / Links</div>
          </div>
        </div>

        <div className="metric-card border-red">
          <div className="metric-icon red"><ShieldAlert size={24} /></div>
          <div>
            <div className="metric-value text-red">{summary.suspiciousCount || 0}</div>
            <div className="metric-label">Suspicious / Central Nodes</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon amber"><Layers size={24} /></div>
          <div>
            <div className="metric-value">{summary.clusterCount || 0}</div>
            <div className="metric-label">Detected Clusters</div>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Graph + Forms */}
      <div className="content-grid">
        {/* Left / Top: Interactive D3 Graph Visualization */}
        <div className="card graph-card">
          <div className="card-header-flex">
            <h3 className="card-title flex-align">
              <Activity className="icon-blue" size={20} style={{ marginRight: 8 }} />
              Network Graph Visualization
            </h3>
            <span className="badge badge-info">Interactive D3 Force Simulation</span>
          </div>
          <NetworkGraph nodes={nodes} edges={edges} onSelectNode={setSelectedNode} />
        </div>

        {/* Right / Side: Selected Node Details & Management Forms */}
        <div className="side-column">
          {selectedNode ? (
            <div className="card selected-node-card">
              <div className="card-header-flex">
                <h3 className="card-title">Node Intelligence Detail</h3>
                <button
                  className="btn-close"
                  onClick={() => setSelectedNode(null)}
                >
                  &times;
                </button>
              </div>

              <div className="node-detail-body">
                <div className="node-header">
                  <span className={`node-badge ${selectedNode.isSuspicious ? 'badge-red' : 'badge-blue'}`}>
                    {selectedNode.isSuspicious ? 'HIGH RISK / SUSPICIOUS' : 'REGULAR NODE'}
                  </span>
                  <h4>{selectedNode.name}</h4>
                  <p className="alias-text">"{selectedNode.alias || 'No Alias'}"</p>
                </div>

                <div className="detail-row">
                  <span>Role:</span> <strong>{selectedNode.role}</strong>
                </div>
                <div className="detail-row">
                  <span>Risk Level:</span> <strong>{selectedNode.riskLevel}</strong>
                </div>
                <div className="detail-row">
                  <span>Status:</span> <strong>{selectedNode.status}</strong>
                </div>
                <div className="detail-row">
                  <span>Location:</span> <strong>{selectedNode.location}</strong>
                </div>

                <div className="ai-metrics-box">
                  <div className="ai-metrics-title">NetworkX AI Centrality Metrics</div>
                  <div className="detail-row">
                    <span>Degree Centrality:</span> <strong>{selectedNode.degreeCentrality ?? 0}</strong>
                  </div>
                  <div className="detail-row">
                    <span>Betweenness Centrality:</span> <strong>{selectedNode.betweennessCentrality ?? 0}</strong>
                  </div>
                  <div className="detail-row">
                    <span>Detected Cluster ID:</span> <strong>Cluster #{selectedNode.cluster ?? 0}</strong>
                  </div>
                </div>

                {selectedNode.notes && (
                  <div className="notes-box">
                    <strong>Intel Notes:</strong>
                    <p>{selectedNode.notes}</p>
                  </div>
                )}

                <button
                  onClick={() => onDeleteCriminal(selectedNode.id)}
                  className="btn btn-danger full-width mt-10"
                >
                  <Trash2 size={16} style={{ marginRight: 6 }} /> Delete Node
                </button>
              </div>
            </div>
          ) : (
            <div className="card click-info-card">
              <p>💡 <em>Click any node in the graph visualization to view detailed AI network centrality metrics and intel.</em></p>
            </div>
          )}

          <CriminalForm onAddCriminal={onAddCriminal} />
          <RelationshipForm nodes={nodes} onAddRelationship={onAddRelationship} />
        </div>
      </div>

      {/* Network Data Tables */}
      <div className="tables-grid">
        {/* Criminal Nodes Table */}
        <div className="card">
          <h3 className="card-title">Criminal Directory ({nodes.length})</h3>
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name & Alias</th>
                  <th>Role</th>
                  <th>Risk Level</th>
                  <th>AI Risk Status</th>
                  <th>Cluster</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {nodes.map((n) => (
                  <tr key={n.id} className={n.isSuspicious ? 'highlight-red-row' : ''}>
                    <td>
                      <strong>{n.name}</strong>
                      {n.alias && <div className="sub-text">"{n.alias}"</div>}
                    </td>
                    <td>{n.role}</td>
                    <td>
                      <span className={`badge risk-${n.riskLevel?.toLowerCase()}`}>
                        {n.riskLevel}
                      </span>
                    </td>
                    <td>
                      {n.isSuspicious ? (
                        <span className="badge badge-red-pulsing">SUSPICIOUS NODE (RED)</span>
                      ) : (
                        <span className="badge badge-gray">Normal</span>
                      )}
                    </td>
                    <td>Cluster #{n.cluster ?? 0}</td>
                    <td>
                      <button
                        onClick={() => onDeleteCriminal(n.id)}
                        className="btn-icon btn-icon-danger"
                        title="Delete Criminal"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Relationships Table */}
        <div className="card">
          <h3 className="card-title">Network Relationships ({edges.length})</h3>
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Source</th>
                  <th>Type</th>
                  <th>Target</th>
                  <th>Strength</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {edges.map((e) => {
                  const srcNode = nodes.find((n) => n.id === (e.source.id || e.source));
                  const tgtNode = nodes.find((n) => n.id === (e.target.id || e.target));
                  return (
                    <tr key={e.id}>
                      <td>{srcNode ? srcNode.name : e.source}</td>
                      <td><span className="badge badge-purple">{e.relationshipType}</span></td>
                      <td>{tgtNode ? tgtNode.name : e.target}</td>
                      <td>{e.strength} / 10</td>
                      <td>
                        <button
                          onClick={() => onDeleteRelationship(e.id)}
                          className="btn-icon btn-icon-danger"
                          title="Delete Relationship"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
