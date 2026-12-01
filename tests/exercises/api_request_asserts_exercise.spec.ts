import { test, expect } from "@playwright/test";

test("Cviceni testu Request", async ({ request }) => {
  const response = await request.get(
    "https://tegb-backend-877a0b063d29.herokuapp.com/eshop/4",
  );

  const responseBody = await response.json();
  expect(responseBody.userId, "Body obsahuje userId").toBeTruthy(); /// toHaveProty userid by malo byt asi
  expect(
    typeof responseBody.active,
    "Body obsahuje hodnotu active ako number",
  ).toBe("number");
  expect(responseBody.username, "Porovnane username hodnoty petrfifka").toBe(
    "petrfifka",
  );
});
