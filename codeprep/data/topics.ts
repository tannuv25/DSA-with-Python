import type { Topic } from "@/types/question";

export const topics: Topic[] = [
  { name: "Arrays", slug: "arrays", description: "Build fluency with indexing, traversal, and in-place operations.", icon: "Grid2X2" },
  { name: "Strings", slug: "strings", description: "Work through character sequences, comparisons, and transformations.", icon: "Type" },
  { name: "Hashing", slug: "hashing", description: "Use maps and sets to make lookups and frequency checks efficient.", icon: "Hash" },
  { name: "Two Pointers", slug: "two-pointers", description: "Coordinate two positions to make linear scans more powerful.", icon: "MoveHorizontal" },
  { name: "Sliding Window", slug: "sliding-window", description: "Find useful ranges in a sequence without repeating work.", icon: "ScanSearch" },
  { name: "Searching", slug: "searching", description: "Narrow down candidate answers with careful search strategies.", icon: "Search" },
  { name: "Sorting", slug: "sorting", description: "Order data and recognize when sorting simplifies a problem.", icon: "ArrowDownUp" },
  { name: "Linked Lists", slug: "linked-lists", description: "Practice pointer movement, list structure, and edge cases.", icon: "Link2" },
  { name: "Stack", slug: "stack", description: "Track nested state and last-in-first-out operations.", icon: "Layers3" },
  { name: "Queue", slug: "queue", description: "Explore ordered processing and breadth-first traversal.", icon: "List" },
  { name: "Trees", slug: "trees", description: "Traverse hierarchical data recursively and iteratively.", icon: "GitFork" },
  { name: "Binary Search Trees", slug: "binary-search-trees", description: "Use ordering properties to reason about tree operations.", icon: "GitBranch" },
  { name: "Graphs", slug: "graphs", description: "Model relationships and explore connected structures.", icon: "Network" },
  { name: "Greedy", slug: "greedy", description: "Make locally optimal choices and understand when they work.", icon: "Workflow" },
  { name: "Recursion", slug: "recursion", description: "Break a problem into smaller instances with a clear base case.", icon: "Repeat2" },
  { name: "Backtracking", slug: "backtracking", description: "Explore choices systematically and prune unpromising paths.", icon: "Waypoints" },
  { name: "Dynamic Programming", slug: "dynamic-programming", description: "Reuse solutions to overlapping subproblems and build up answers.", icon: "Table2" },
  { name: "Heaps", slug: "heaps", description: "Keep track of top-priority values as data changes.", icon: "Boxes" },
  { name: "Tries", slug: "tries", description: "Represent prefixes to make string lookup and search efficient.", icon: "Route" },
  { name: "Bit Manipulation", slug: "bit-manipulation", description: "Reason about values at the bit level with compact operations.", icon: "Binary" },
];
