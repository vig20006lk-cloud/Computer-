import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import Dashboard from './components/Dashboard';

const SOCKET_SERVER_URL = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '/';

export default function App() {
  const [networkData, setNetworkData] = useState({
    nodes: [],
    edges: [],
    summary: {}
  });
  const [selectedNode, setSelectedNode] = useState(null);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    // Connect to Socket.io backend
    const newSocket = io(SOCKET_SERVER_URL, {
      transports: ['websocket', 'polling']
    });

    setSocket(newSocket);

    newSocket.on('connect', () => {
      console.log('Connected to real-time Socket.io network server');
    });

    // Handle real-time network graph updates from NetworkX AI backend
    newSocket.on('network_update', (data) => {
      console.log('Real-time network update received:', data);
      setNetworkData(data);
    });

    // Fallback initial API fetch if socket connection takes time
    fetch('/api/network')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.nodes) {
          setNetworkData(data);
        }
      })
      .catch((err) => console.log('Initial API fetch fallback:', err));

    return () => {
      newSocket.close();
    };
  }, []);

  const handleAddCriminal = async (criminalData) => {
    try {
      const res = await fetch('/api/criminals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(criminalData)
      });
      if (!res.ok) throw new Error('Failed to add criminal node');
    } catch (err) {
      console.error('Error adding criminal:', err);
      // Fallback local update if API not available
      const newNode = {
        id: Date.now().toString(),
        ...criminalData,
        isSuspicious: criminalData.riskLevel === 'High' || criminalData.riskLevel === 'Critical',
        cluster: 0
      };
      setNetworkData((prev) => ({
        ...prev,
        nodes: [...prev.nodes, newNode]
      }));
    }
  };

  const handleAddRelationship = async (relData) => {
    try {
      const res = await fetch('/api/relationships', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(relData)
      });
      if (!res.ok) throw new Error('Failed to add relationship');
    } catch (err) {
      console.error('Error adding relationship:', err);
      const newEdge = {
        id: 'e_' + Date.now().toString(),
        ...relData
      };
      setNetworkData((prev) => ({
        ...prev,
        edges: [...prev.edges, newEdge]
      }));
    }
  };

  const handleDeleteCriminal = async (id) => {
    try {
      await fetch(`/api/criminals/${id}`, { method: 'DELETE' });
    } catch (err) {
      console.error('Error deleting criminal:', err);
      setNetworkData((prev) => ({
        ...prev,
        nodes: prev.nodes.filter((n) => n.id !== id),
        edges: prev.edges.filter((e) => e.source !== id && e.target !== id)
      }));
    }
    if (selectedNode && selectedNode.id === id) {
      setSelectedNode(null);
    }
  };

  const handleDeleteRelationship = async (id) => {
    try {
      await fetch(`/api/relationships/${id}`, { method: 'DELETE' });
    } catch (err) {
      console.error('Error deleting relationship:', err);
      setNetworkData((prev) => ({
        ...prev,
        edges: prev.edges.filter((e) => e.id !== id)
      }));
    }
  };

  return (
    <div className="app-container">
      <Dashboard
        nodes={networkData.nodes}
        edges={networkData.edges}
        summary={networkData.summary}
        selectedNode={selectedNode}
        setSelectedNode={setSelectedNode}
        onAddCriminal={handleAddCriminal}
        onAddRelationship={handleAddRelationship}
        onDeleteCriminal={handleDeleteCriminal}
        onDeleteRelationship={handleDeleteRelationship}
      />
    </div>
  );
}
