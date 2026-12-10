import { mkdirSync, writeFileSync } from "node:fs";

const story =
  "At 3 AM the on-call phone rang for a service nobody on the team had ever heard of, and the only documentation was a Slack message from an engineer who quit two years ago that read: 'good luck.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
