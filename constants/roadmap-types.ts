export type RoadmapNode = {
  id: string;
  title: string;
  summary: string;
  durationHint?: string;
  links: { label: string; url: string }[];
};

export type RoadmapEdge = { from: string; to: string };

export type GeneratedRoadmap = {
  topic: string;
  summary: string;
  estimatedDuration: string;
  nodes: RoadmapNode[];
  edges: RoadmapEdge[];
};