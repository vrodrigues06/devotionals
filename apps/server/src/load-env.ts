import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const parseEnvValue = (rawValue: string): string => {
  const value = rawValue.trim();

  if (
    (value.startsWith("\"") && value.endsWith("\"")) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    const unquoted = value.slice(1, -1);

    if (value.startsWith("\"")) {
      return unquoted
        .replace(/\\n/g, "\n")
        .replace(/\\r/g, "\r")
        .replace(/\\t/g, "\t")
        .replace(/\\"/g, "\"")
        .replace(/\\\\/g, "\\");
    }

    return unquoted;
  }

  const commentIndex = value.indexOf(" #");

  return commentIndex >= 0 ? value.slice(0, commentIndex).trimEnd() : value;
};

const parseEnvFile = (contents: string): Record<string, string> => {
  const parsed: Record<string, string> = {};

  for (const line of contents.split(/\r?\n/u)) {
    const trimmed = line.trim();

    if (trimmed.length === 0 || trimmed.startsWith("#")) {
      continue;
    }

    const separatorIndex = line.indexOf("=");

    if (separatorIndex <= 0) {
      continue;
    }

    const key = line.slice(0, separatorIndex).trim();

    if (!/^[A-Za-z_][A-Za-z0-9_]*$/u.test(key)) {
      continue;
    }

    parsed[key] = parseEnvValue(line.slice(separatorIndex + 1));
  }

  return parsed;
};

export const loadServerEnvFile = (
  env: NodeJS.ProcessEnv = process.env,
  envFilePath = resolve(dirname(fileURLToPath(import.meta.url)), "..", ".env")
): void => {
  if (!existsSync(envFilePath)) {
    return;
  }

  const parsed = parseEnvFile(readFileSync(envFilePath, "utf8"));

  for (const [key, value] of Object.entries(parsed)) {
    env[key] ??= value;
  }
};

export { parseEnvFile };
