/**
 * @internal
 */
export const execReg = (
  reg: RegExp,
  text: string,
  shouldRender?: (matchedText: string, matchResult: RegExpExecArray) => boolean
): RegExpExecArray[] => {
  const results: RegExpExecArray[] = [];
  const regex = reg.global ? reg : new RegExp(reg.source, reg.flags + "g");
  for (const match of text.matchAll(regex)) {
    const matchedText = match[0]!;
    if (!matchedText || (shouldRender && !shouldRender(matchedText, match))) {
      continue;
    }
    results.push(match);
  }
  return results;
};
