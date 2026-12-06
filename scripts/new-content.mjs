#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const COLLECTIONS = {
  blog: {
    dir: "content/blogs",
    needsTopic: true,
    defaultTopic: "ai",
    defaultStatus: "Draft",
    statuses: ["Draft", "Published"],
  },
  project: {
    dir: "content/projects",
    defaultCategory: "personal-products",
    defaultStatus: "Concept",
    statuses: ["Concept", "Development", "Live", "Archived"],
  },
  experiment: {
    dir: "content/experiments",
    defaultStatus: "Proposed",
    statuses: ["Proposed", "Running", "Concluded"],
  },
  book: {
    dir: "content/books",
    defaultStatus: "Wishlist",
    statuses: ["Wishlist", "Reading", "Completed"],
  },
  idea: {
    dir: "content/idea-graveyard",
    defaultStatus: "Explored",
    statuses: ["Explored", "Paused", "Abandoned", "Revived"],
  },
  photography: {
    dir: "content/beyond-tech/photography",
    defaultStatus: "Draft",
    statuses: ["Draft", "Published"],
  },
  travel: {
    dir: "content/beyond-tech/travel",
    defaultStatus: "Draft",
    statuses: ["Draft", "Published"],
  },
  poetry: {
    dir: "content/beyond-tech/poetry",
    defaultStatus: "Draft",
    statuses: ["Draft", "Published"],
  },
};

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function today() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function usage() {
  const types = Object.keys(COLLECTIONS).join(" | ");
  console.log(`Usage: npm run new <type> ["Title"] [--topic <topic>] [--category <category>]`);
  console.log(`Types: ${types}`);
}

async function main() {
  const args = process.argv.slice(2);
  const type = args[0]?.toLowerCase();

  if (!type || !COLLECTIONS[type]) {
    usage();
    process.exit(1);
  }

  const config = COLLECTIONS[type];
  let title = "";
  let topic = "";
  let category = "";

  for (let i = 1; i < args.length; i++) {
    if (args[i] === "--topic" && args[i + 1]) {
      topic = args[++i];
    } else if (args[i] === "--category" && args[i + 1]) {
      category = args[++i];
    } else if (!title) {
      title = args[i];
    } else {
      title += ` ${args[i]}`;
    }
  }

  const rl = readline.createInterface({ input, output });
  try {
    if (!title) {
      title = (await rl.question(`Title for new ${type}: `)).trim();
    }
    if (!title) {
      console.error("Error: Title is required.");
      process.exit(1);
    }

    if (config.needsTopic && !topic) {
      const existing = fs.existsSync(config.dir)
        ? fs
            .readdirSync(config.dir, { withFileTypes: true })
            .filter((d) => d.isDirectory())
            .map((d) => d.name)
            .join(", ")
        : config.defaultTopic;
      const answer = (
        await rl.question(`Topic folder (${existing}) [${config.defaultTopic}]: `)
      ).trim();
      topic = answer || config.defaultTopic;
    }

    if (type === "project" && !category) {
      const answer = (
        await rl.question(
          `Category (personal-products, open-source-developer-tools, professional-engineering, websites-client-projects, research-explorations) [${config.defaultCategory}]: `
        )
      ).trim();
      category = answer || config.defaultCategory;
    }
  } finally {
    rl.close();
  }

  const slug = slugify(title);
  if (!slug) {
    console.error("Error: Could not derive a valid filename slug from title.");
    process.exit(1);
  }

  const targetDir = config.needsTopic ? path.join(config.dir, slugify(topic)) : config.dir;
  fs.mkdirSync(targetDir, { recursive: true });

  const filePath = path.join(targetDir, `${slug}.md`);
  if (fs.existsSync(filePath)) {
    console.error(`Error: File already exists at ${filePath}`);
    process.exit(1);
  }

  const date = today();
  const frontmatter = [
    "---",
    `title: ${JSON.stringify(title)}`,
    `summary: ""`,
    ...(type === "project" ? [`category: ${JSON.stringify(category)}`, `areas: ""`] : []),
    `created: "${date}"`,
    `updated: "${date}"`,
    `published: null`,
    `status: "${config.defaultStatus}" # ${config.statuses.join(" | ")}`,
    `draft: true`,
    `tags: []`,
    `related:`,
    `  blogs: []`,
    `  projects: []`,
    `  experiments: []`,
    "---",
    "",
    "",
  ].join("\n");

  fs.writeFileSync(filePath, frontmatter, "utf8");
  console.log(`Created ${filePath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
