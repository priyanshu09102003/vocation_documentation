"use client";

import { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  type NodeTypes,
} from "@xyflow/react";
import dagre from "dagre";
import { ExternalLink } from "lucide-react";
import type { RoadmapNode, RoadmapEdge } from "@/constants/roadmap-types";

export type { RoadmapNode as RoadmapNodeData, RoadmapEdge };

const NODE_WIDTH = 280;
const NODE_HEIGHT = 160;

function layout(nodes: RoadmapNode[], edges: RoadmapEdge[]): Node[] {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: "TB", nodesep: 40, ranksep: 80 });
  nodes.forEach((n) => g.setNode(n.id, { width: NODE_WIDTH, height: NODE_HEIGHT }));
  edges.forEach((e) => g.setEdge(e.from, e.to));
  dagre.layout(g);
  return nodes.map((n) => {
    const pos = g.node(n.id);
    return {
      id: n.id,
      type: "step",
      position: { x: pos.x - NODE_WIDTH / 2, y: pos.y - NODE_HEIGHT / 2 },
      data: n,
    };
  });
}

function StepNode({ data }: { data: RoadmapNode }) {
  return (
    <div className="card-surface w-[280px] p-4 text-left">
      <Handle type="target" position={Position.Top} />
      <div className="mb-1 flex items-center justify-between gap-2">
        <span className="grid h-6 w-6 place-items-center rounded-md bg-gradient-brand text-[11px] font-bold text-primary-foreground">
          {data.id}
        </span>
        {data.durationHint && (
          <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
            {data.durationHint}
          </span>
        )}
      </div>
      <h4 className="font-display text-base leading-snug">{data.title}</h4>
      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{data.summary}</p>
      {data.links?.length > 0 && (
        <div className="mt-2 space-y-1">
          {data.links.slice(0, 3).map((l) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-2 truncate rounded-md border border-border/60 bg-surface/40 px-2 py-1 text-[11px] hover:border-brand-cyan/40 hover:text-brand-cyan"
            >
              <span className="truncate">{l.label}</span>
              <ExternalLink className="h-3 w-3 shrink-0 opacity-60 group-hover:opacity-100" />
            </a>
          ))}
        </div>
      )}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

const nodeTypes: NodeTypes = { step: StepNode };

export function RoadmapFlow({
  nodes,
  edges,
}: {
  nodes: RoadmapNode[];
  edges: RoadmapEdge[];
}) {
  const initialNodes = useMemo(() => layout(nodes, edges), [nodes, edges]);
  const initialEdges: Edge[] = useMemo(
    () =>
      edges.map((e, i) => ({
        id: `e${i}-${e.from}-${e.to}`,
        source: e.from,
        target: e.to,
        animated: true,
      })),
    [edges]
  );

  const [rfNodes, setRfNodes, onNodesChange] = useNodesState(initialNodes);
  const [rfEdges, setRfEdges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    <ReactFlow
      nodes={rfNodes}
      edges={rfEdges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: 0.2 }}
      proOptions={{ hideAttribution: true }}
      colorMode="dark"
    >
      <Background gap={24} size={1} color="oklch(1 0 0 / 0.05)" />
      <Controls className="!bg-surface !text-foreground" />
    </ReactFlow>
  );
}