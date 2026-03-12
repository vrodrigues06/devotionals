import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

import { describe, expect, it } from "vitest";

import { loadServerEnvFile, parseEnvFile } from "../src/load-env.js";

describe("loadServerEnvFile", () => {
  it("parses quoted values from .env content", () => {
    const parsed = parseEnvFile([
      "DATABASE_URL=\"postgresql://postgres:1234@127.0.0.1:5432/devotional?schema=public\"",
      "PORT=4100"
    ].join("\n"));

    expect(parsed).toEqual({
      DATABASE_URL: "postgresql://postgres:1234@127.0.0.1:5432/devotional?schema=public",
      PORT: "4100"
    });
  });

  it("loads .env values without overwriting the current shell environment", () => {
    const tempDir = mkdtempSync(join(tmpdir(), "devotional-server-env-"));
    const envFilePath = join(tempDir, ".env");

    writeFileSync(
      envFilePath,
      [
        "DATABASE_URL=\"postgresql://postgres:1234@127.0.0.1:5432/devotional?schema=public\"",
        "PORT=4100"
      ].join("\n")
    );

    const env: NodeJS.ProcessEnv = {
      PORT: "9999"
    };

    try {
      loadServerEnvFile(env, envFilePath);

      expect(env).toMatchObject({
        DATABASE_URL: "postgresql://postgres:1234@127.0.0.1:5432/devotional?schema=public",
        PORT: "9999"
      });
    } finally {
      rmSync(tempDir, { force: true, recursive: true });
    }
  });
});
