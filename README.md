# AI Prompt Injection Guard Kit Lite

Free TypeScript Lite starter for detecting a few obvious prompt-injection patterns.

This is the public Lite version of AI Prompt Injection Guard Kit by ArchiNode.

## What This Includes

- Direct instruction override detector
- System prompt leakage detector
- Hidden HTML instruction detector
- Basic safe snippet output
- Basic demo
- Vitest tests

## Free Lite vs Paid Kit

| Feature | Lite | Paid Kit |
| --- | --- | --- |
| Direct override detection | Yes | Yes |
| System prompt leakage detection | Yes | Yes |
| Hidden HTML instruction detection | Yes | Yes |
| Segment-based scanning | No | Yes |
| Tool/action abuse detector | No | Yes |
| Data-exfiltration detector | No | Yes |
| Jailbreak phrase detector | No | Yes |
| Hidden markdown detector | No | Yes |
| Custom detector support | No | Yes |
| Safe log summary | No | Yes |
| Optional raw debug mode | No | Yes |
| Markdown report generator | No | Yes |
| Prompt boundary helper | No | Yes |
| CLI and Next.js route reference | No | Yes |
| Commercial license | No | Yes |

Paid version:
https://archinode.gumroad.com/l/ai-prompt-injection-guard-kit

## Run

```bash
pnpm install
pnpm test
pnpm run dev
```

## Important

This is a starter detector, not complete prompt-injection prevention.

False positives and false negatives are expected.
