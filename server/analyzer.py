import sys
import json
import networkx as nx

def analyze_network(data):
    """
    Expects data format:
    {
      "nodes": [{"id": "1", "name": "Boss", "riskLevel": "High", ...}],
      "edges": [{"source": "1", "target": "2", "relationshipType": "financial", "strength": 5}]
    }
    """
    nodes = data.get("nodes", [])
    edges = data.get("edges", [])

    G = nx.Graph()

    for node in nodes:
        node_id = str(node.get("id") or node.get("_id"))
        G.add_node(node_id, **node)

    for edge in edges:
        src = str(edge.get("source"))
        tgt = str(edge.get("target"))
        weight = float(edge.get("strength") or 1)
        if src in G and tgt in G:
            G.add_edge(src, tgt, weight=weight, relationshipType=edge.get("relationshipType", "unknown"))

    # Compute Centrality Metrics
    if len(G.nodes) > 0:
        deg_centrality = nx.degree_centrality(G)
        try:
            between_centrality = nx.betweenness_centrality(G)
        except Exception:
            between_centrality = {n: 0.0 for n in G.nodes}
        try:
            pagerank = nx.pagerank(G)
        except Exception:
            pagerank = {n: 0.0 for n in G.nodes}
    else:
        deg_centrality = {}
        between_centrality = {}
        pagerank = {}

    # Community Detection (Clusters)
    clusters = {}
    if len(G.nodes) > 1:
        try:
            communities = list(nx.community.greedy_modularity_communities(G))
            for cluster_idx, community in enumerate(communities):
                for node_id in community:
                    clusters[node_id] = cluster_idx
        except Exception as e:
            for idx, n in enumerate(G.nodes):
                clusters[n] = 0
    elif len(G.nodes) == 1:
        node_id = list(G.nodes)[0]
        clusters[node_id] = 0

    deg_values = list(deg_centrality.values())
    between_values = list(between_centrality.values())

    max_deg = max(deg_values) if deg_values else 0
    max_between = max(between_values) if between_values else 0

    analyzed_nodes = []
    for node in nodes:
        node_id = str(node.get("id") or node.get("_id"))
        deg = deg_centrality.get(node_id, 0.0)
        btw = between_centrality.get(node_id, 0.0)
        pr = pagerank.get(node_id, 0.0)
        cluster_id = clusters.get(node_id, 0)

        risk_level = str(node.get("riskLevel", "")).lower()
        is_suspicious = (
            risk_level in ["high", "critical"] or
            (max_deg > 0 and deg >= max_deg * 0.75) or
            (max_between > 0 and btw >= max_between * 0.75)
        )

        node_copy = dict(node)
        node_copy["degreeCentrality"] = round(deg, 4)
        node_copy["betweennessCentrality"] = round(btw, 4)
        node_copy["pageRank"] = round(pr, 4)
        node_copy["cluster"] = cluster_id
        node_copy["isSuspicious"] = is_suspicious
        analyzed_nodes.append(node_copy)

    summary = {
        "totalNodes": len(nodes),
        "totalEdges": len(edges),
        "suspiciousCount": sum(1 for n in analyzed_nodes if n.get("isSuspicious")),
        "clusterCount": len(set(clusters.values())) if clusters else 0,
        "density": round(nx.density(G), 4) if len(G.nodes) > 1 else 0.0
    }

    return {
        "nodes": analyzed_nodes,
        "edges": edges,
        "summary": summary
    }

if __name__ == "__main__":
    try:
        input_data = sys.stdin.read()
        if not input_data.strip():
            print(json.dumps({"nodes": [], "edges": [], "summary": {}}))
            sys.exit(0)

        data = json.loads(input_data)
        result = analyze_network(data)
        print(json.dumps(result, indent=2))
    except Exception as e:
        sys.stderr.write(f"Error in Python analyzer: {str(e)}\n")
        sys.exit(1)
