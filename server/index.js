const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const mongoose = require('mongoose');
const { spawn } = require('child_process');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

app.use(cors());
app.use(express.json());

// In-memory fallback database if MongoDB is not running
let useInMemoryDb = false;
let inMemoryNodes = [
  { id: '1', name: 'Victor "The Snake" Vance', alias: 'Viper', role: 'Boss', riskLevel: 'Critical', status: 'Active', location: 'Miami', notes: 'Head of syndicate' },
  { id: '2', name: 'Carlos "El Toro" Mendez', alias: 'Toro', role: 'Enforcer', riskLevel: 'High', status: 'Active', location: 'Bogota', notes: 'Main enforcer' },
  { id: '3', name: 'Elena Rostova', alias: 'Cyber', role: 'Financial Handler', riskLevel: 'High', status: 'Under Surveillance', location: 'Zurich', notes: 'Money laundering' },
  { id: '4', name: 'Marcus Brody', alias: 'Shadow', role: 'Logistics', riskLevel: 'Medium', status: 'Active', location: 'Rotterdam', notes: 'Port smuggling' },
  { id: '5', name: 'Dimitri Volkov', alias: 'Hammer', role: 'Weapons Specialist', riskLevel: 'High', status: 'Wanted', location: 'Prague', notes: 'Arms dealer' }
];

let inMemoryEdges = [
  { id: 'e1', source: '1', target: '2', relationshipType: 'Boss', strength: 9 },
  { id: 'e2', source: '1', target: '3', relationshipType: 'Money Laundering', strength: 8 },
  { id: 'e3', source: '2', target: '4', relationshipType: 'Subordinate', strength: 6 },
  { id: 'e4', source: '3', target: '4', relationshipType: 'Financial', strength: 7 },
  { id: 'e5', source: '1', target: '5', relationshipType: 'Drug Trafficking', strength: 8 }
];

// MongoDB Connection Attempt
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/criminal_network';
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB database');
  })
  .catch(err => {
    console.warn('MongoDB connection unavailable. Operating with in-memory graph database.');
    useInMemoryDb = true;
  });

const CriminalNode = require('./models/Node');
const Relationship = require('./models/Relationship');

// Helper to run Python NetworkX analysis
function runPythonAnalysis(nodes, edges) {
  return new Promise((resolve, reject) => {
    const pythonProc = spawn('python3', [path.join(__dirname, 'analyzer.py')]);
    let output = '';
    let errorOutput = '';

    pythonProc.stdout.on('data', (data) => {
      output += data.toString();
    });

    pythonProc.stderr.on('data', (data) => {
      errorOutput += data.toString();
    });

    pythonProc.on('close', (code) => {
      if (code !== 0) {
        console.error('Python script error:', errorOutput);
        const analyzedNodes = nodes.map(n => ({
          ...n,
          isSuspicious: n.riskLevel === 'Critical' || n.riskLevel === 'High',
          cluster: 0,
          degreeCentrality: 0.5,
          betweennessCentrality: 0.5
        }));
        return resolve({
          nodes: analyzedNodes,
          edges,
          summary: {
            totalNodes: nodes.length,
            totalEdges: edges.length,
            suspiciousCount: analyzedNodes.filter(n => n.isSuspicious).length,
            clusterCount: 1,
            density: 0.5
          }
        });
      }
      try {
        const result = JSON.parse(output);
        resolve(result);
      } catch (err) {
        reject(err);
      }
    });

    pythonProc.stdin.write(JSON.stringify({ nodes, edges }));
    pythonProc.stdin.end();
  });
}

async function getAnalyzedGraph() {
  let nodes, edges;
  if (!useInMemoryDb && mongoose.connection.readyState === 1) {
    const dbNodes = await CriminalNode.find({}).lean();
    const dbEdges = await Relationship.find({}).lean();
    nodes = dbNodes.map(n => ({ ...n, id: n.id || n._id.toString() }));
    edges = dbEdges.map(e => ({ ...e, id: e.id || e._id.toString() }));
  } else {
    nodes = inMemoryNodes;
    edges = inMemoryEdges;
  }

  return await runPythonAnalysis(nodes, edges);
}

// REST APIs
app.get('/api/network', async (req, res) => {
  try {
    const analyzed = await getAnalyzedGraph();
    res.json(analyzed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/criminals', async (req, res) => {
  try {
    const { name, alias, role, riskLevel, status, location, notes } = req.body;
    const newNode = {
      id: Date.now().toString(),
      name,
      alias: alias || '',
      role: role || 'Member',
      riskLevel: riskLevel || 'Medium',
      status: status || 'Active',
      location: location || 'Unknown',
      notes: notes || ''
    };

    if (!useInMemoryDb && mongoose.connection.readyState === 1) {
      await CriminalNode.create(newNode);
    } else {
      inMemoryNodes.push(newNode);
    }

    const graphData = await getAnalyzedGraph();
    io.emit('network_update', graphData);
    res.status(201).json(newNode);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/criminals/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!useInMemoryDb && mongoose.connection.readyState === 1) {
      await CriminalNode.deleteOne({ id });
      await Relationship.deleteMany({ $or: [{ source: id }, { target: id }] });
    } else {
      inMemoryNodes = inMemoryNodes.filter(n => n.id !== id);
      inMemoryEdges = inMemoryEdges.filter(e => e.source !== id && e.target !== id);
    }

    const graphData = await getAnalyzedGraph();
    io.emit('network_update', graphData);
    res.json({ message: 'Criminal node deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/relationships', async (req, res) => {
  try {
    const { source, target, relationshipType, strength, notes } = req.body;
    const newEdge = {
      id: 'e_' + Date.now().toString(),
      source,
      target,
      relationshipType: relationshipType || 'Associate',
      strength: Number(strength) || 5,
      notes: notes || ''
    };

    if (!useInMemoryDb && mongoose.connection.readyState === 1) {
      await Relationship.create(newEdge);
    } else {
      inMemoryEdges.push(newEdge);
    }

    const graphData = await getAnalyzedGraph();
    io.emit('network_update', graphData);
    res.status(201).json(newEdge);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/relationships/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!useInMemoryDb && mongoose.connection.readyState === 1) {
      await Relationship.deleteOne({ id });
    } else {
      inMemoryEdges = inMemoryEdges.filter(e => e.id !== id);
    }

    const graphData = await getAnalyzedGraph();
    io.emit('network_update', graphData);
    res.json({ message: 'Relationship deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Socket.io connection logic
io.on('connection', async (socket) => {
  console.log('Client connected:', socket.id);

  try {
    const initialGraph = await getAnalyzedGraph();
    socket.emit('network_update', initialGraph);
  } catch (err) {
    console.error('Error sending initial graph:', err);
  }

  socket.on('request_analysis', async () => {
    const graphData = await getAnalyzedGraph();
    io.emit('network_update', graphData);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Criminal Network Backend Server running on port ${PORT}`);
});
