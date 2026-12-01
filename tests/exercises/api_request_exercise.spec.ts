import { test } from "@playwright/test";

test("Exercise Api Get Request", async ({ request }) => {
  await request.get("https://www.tredgate.cloud/courses");
});
