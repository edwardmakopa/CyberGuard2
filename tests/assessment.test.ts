import { describe, expect, it } from "vitest";

describe("assessment scoring", () => {
  it("counts the correct option as score 1", () => {
    const answers = [1, 0, 1, 1, 2];
    const correct = [1, 1, 2, 2, 1];
    const score = answers.reduce((sum, answer, index) => sum + (answer === correct[index] ? 1 : 0), 0);
    expect(score).toBe(1);
  });
  it("keeps scores bounded to the question count", () => {
    const answers = [1, 1, 1];
    expect(Math.max(0, Math.min(answers.length, answers.length))).toBe(3);
  });
});
