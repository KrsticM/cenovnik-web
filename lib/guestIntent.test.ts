import { describe, expect, it } from "vitest";
import { intentNext, parseReason, signInHref, withoutIntent } from "@/lib/guestIntent";

const page = "https://app.test/proizvodi?q=mleko&sort=price_asc";

describe("intentNext", () => {
  it("keeps the guest's search and adds the product to resume adding after sign-in", () => {
    expect(intentNext(page, "dodaj", "p1")).toBe("/proizvodi?q=mleko&sort=price_asc&proizvod=p1&dodaj=1");
  });

  it("replaces an earlier pending action instead of stacking it", () => {
    expect(intentNext(`${page}&dodaj=1&moji-marketi=1`, "lista")).toBe("/proizvodi?q=mleko&sort=price_asc&lista=1");
  });

  it("asks for the markets picker after sign-in for the markets reason", () => {
    expect(intentNext(page, "marketi")).toBe("/proizvodi?q=mleko&sort=price_asc&moji-marketi=1");
  });
});

describe("signInHref", () => {
  it("carries next encoded, with the reason and optional step", () => {
    expect(signInHref("/proizvodi?proizvod=p1&dodaj=1", "dodaj", "email")).toBe(
      "/prijava?next=%2Fproizvodi%3Fproizvod%3Dp1%26dodaj%3D1&razlog=dodaj&korak=email"
    );
  });
});

describe("parseReason", () => {
  it("rejects anything outside the three reasons", () => {
    expect(parseReason("<script>")).toBeNull();
  });
});

describe("withoutIntent", () => {
  it("returns to the products page with the search but without the pending action or product", () => {
    expect(withoutIntent("/proizvodi?q=mleko&proizvod=p1&dodaj=1")).toBe("/proizvodi?q=mleko");
  });
});
