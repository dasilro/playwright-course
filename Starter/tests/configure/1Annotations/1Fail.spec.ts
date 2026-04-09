import { test, expect, Page } from "@playwright/test";

test.fail("Failing test - 1 ", async () => {
  expect(false).toBeTruthy();
});

const getFlightData = (flightId: string) => {
  //throw new Error("Not implemented yet");
  return {
    data: flightId,
  };
};

test("GetFlightData test ", async () => {
  const flightData = getFlightData("1");
  expect(flightData).toBeDefined();
});
