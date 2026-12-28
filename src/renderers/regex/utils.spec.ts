import { describe, expect, it } from "vitest";
import { execReg } from "./utils.js";

describe("execReg", () => {
  // Bound the old exec loop so a regression fails without hanging the suite.
  const collect = (regex: RegExp, text: string) => {
    let calls = 0;
    return execReg(regex, text, () => {
      if (++calls > text.length + 1) throw new Error("Repeated match");
      return true;
    }).map((match) => [match.index, match[0]]);
  };

  it("skips empty ranges and continues at the next Unicode character", () => {
    expect(collect(/\d*/gu, "😀42!")).toEqual([[2, "42"]]);
    expect(collect(/(?:)/g, "abc")).toEqual([]);
  });

  it("finds matches without requiring the global flag", () => {
    expect(collect(/b/, "a b b")).toEqual([
      [2, "b"],
      [4, "b"],
    ]);
  });

  it("passes the matched text and captures to shouldRender", () => {
    const matches = execReg(/(\w+)/g, "keep skip", (text, match) => {
      expect(text).toBe(match[1]);
      return text === "keep";
    });
    expect(matches.map((match) => match[0])).toEqual(["keep"]);
  });
});
