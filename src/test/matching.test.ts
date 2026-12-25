import { describe, expect, it } from "vitest";

import { rankOpportunities } from "@/lib/matching";
import { starterWorks } from "@/lib/demo-store";

describe("KritiMatch keyword recommendations", () => {
  it("recommends crochet work to a maker with matching skills", () => {
    const matches = rankOpportunities(["Knitting", "Crochet", "Handmade gifts"], starterWorks);
    const crochetMatch = matches.find((match) => match.work.id === "job-crochet");

    expect(crochetMatch?.matchPercent).toBe(100);
    expect(crochetMatch?.matchingSkills).toEqual(["Crochet", "Handmade gifts"]);
  });
});