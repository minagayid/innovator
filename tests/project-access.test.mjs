import assert from "node:assert/strict";
import test from "node:test";
import { buildVisibleProjectQuery } from "../db/project-access.ts";

test("project document query exposes public projects and only the signed-in owner's private projects", () => {
  const query = buildVisibleProjectQuery("owner-123", "project-456");
  assert.match(query.sql, /p\.id = \? AND \(p\.visibility = 'public' OR p\.owner_id = \?\)/);
  assert.deepEqual(query.values, ["project-456", "owner-123"]);

  const anonymousQuery = buildVisibleProjectQuery(undefined, "project-456");
  assert.deepEqual(anonymousQuery.values, ["project-456", ""]);
});

test("two synthetic owners and a guest see the same visibility rules in list and detail", async () => {
  const { DatabaseSync } = await import("node:sqlite");
  const { buildProjectListQuery } = await import("../db/project-pagination.ts");
  const db = new DatabaseSync(":memory:");
  try {
    db.exec(`CREATE TABLE users (id TEXT, display_name TEXT);
      CREATE TABLE projects (id TEXT, slug TEXT, owner_id TEXT, title TEXT, summary TEXT,
      category TEXT, status TEXT, readiness_stage TEXT, visibility TEXT, document_key TEXT,
      created_at TEXT, updated_at TEXT);
      INSERT INTO users VALUES ('alice','Alice'),('bob','Bob');
      INSERT INTO projects (id,owner_id,visibility) VALUES
      ('a','alice','private'),('b','bob','private'),('public','alice','public');`);
    for (const [viewer, expected] of [["alice", ["a","public"]], ["bob", ["b","public"]], [undefined, ["public"]]]) {
      const list = buildProjectListQuery(viewer, { limit: 10, cursor: null });
      assert.deepEqual(db.prepare(list.sql).all(...list.values).map((row) => row.id).sort(), expected);
      for (const id of ["a","b","public"]) {
        const detail = buildVisibleProjectQuery(viewer, id);
        assert.equal(Boolean(db.prepare(detail.sql).get(...detail.values)), expected.includes(id));
      }
    }
  } finally {
    db.close();
  }
});
