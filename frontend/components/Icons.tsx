const common = { width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function Icon({ name }: { name: string }) {
  switch (name) {
    case "heat":
      return (<svg {...common}><rect x="4" y="9" width="16" height="10" rx="2" /><path d="M8 9v10M12 9v10M16 9v10" /><path d="M8 5c1-1 1 1 2 0M12 5c1-1 1 1 2 0M16 5c1-1 1 1 2 0" /></svg>);
    case "ac":
      return (<svg {...common}><rect x="3" y="5" width="18" height="8" rx="2" /><path d="M7 16c0 2-1 3-1 3M12 16v3M17 16c0 2 1 3 1 3" /></svg>);
    case "park":
      return (<svg {...common}><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M10 16V8h3a2.5 2.5 0 0 1 0 5h-3" /></svg>);
    case "win":
      return (<svg {...common}><path d="M5 20V9a7 7 0 0 1 14 0v11z" /><path d="M12 2v18M5 12h14" /></svg>);
    case "gem":
      return (<svg {...common}><path d="M6 4h12l4 5-10 11L2 9z" /><path d="M2 9h20M9 4l3 5 3-5M12 9v11" /></svg>);
    case "lift":
      return (<svg {...common}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 10l3-3 3 3M9 14l3 3 3-3" /></svg>);
    default:
      return null;
  }
}
