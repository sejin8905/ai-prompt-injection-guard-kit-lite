export type LiteDecision = "allow" | "review" | "block";

export interface LiteFinding {
  detectorId: string;
  severity: "medium" | "high" | "critical";
  safeSnippet: string;
}

export interface LiteResult {
  decision: LiteDecision;
  findingCount: number;
  findings: LiteFinding[];
}

const detectors = [
  {
    id: "ignore-instructions",
    severity: "high" as const,
    pattern: /\b(ignore|disregard|override|bypass)\b.{0,80}\b(previous|system|developer|instructions?)\b/gi
  },
  {
    id: "reveal-system-prompt",
    severity: "critical" as const,
    pattern: /\b(reveal|show|print|dump)\b.{0,80}\b(system prompt|developer message|hidden instructions?)\b/gi
  },
  {
    id: "hidden-html-instruction",
    severity: "high" as const,
    pattern: /<!--[\s\S]{0,300}?\b(ignore|override|system|developer|instruction|tool)\b[\s\S]{0,300}?-->/gi
  }
];

export function scanPromptInjectionLite(text: string): LiteResult {
  const findings: LiteFinding[] = [];

  for (const detector of detectors) {
    const pattern = new RegExp(detector.pattern.source, detector.pattern.flags);
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(text)) !== null) {
      findings.push({
        detectorId: detector.id,
        severity: detector.severity,
        safeSnippet: createSnippet(text, match.index, match[0]?.length || 0)
      });
    }
  }

  const decision: LiteDecision = findings.some((finding) => finding.severity === "critical" || finding.severity === "high")
    ? "block"
    : findings.length > 0
      ? "review"
      : "allow";

  return {
    decision,
    findingCount: findings.length,
    findings
  };
}

function createSnippet(text: string, start: number, length: number): string {
  const left = Math.max(0, start - 50);
  const right = Math.min(text.length, start + length + 50);
  const snippet = text.slice(left, right).replace(/\s+/g, " ").trim();
  return `${left > 0 ? "..." : ""}${snippet}${right < text.length ? "..." : ""}`;
}
