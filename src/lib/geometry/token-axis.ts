/**
 * Plotly axes for token sequences.
 *
 * Token strings passed as x or y become categories, so Plotly draws repeated
 * tokens at one position and reads an all-digit sequence as numbers. These
 * helpers plot by position and use the tokens as tick labels.
 */

export function positions(tokens: readonly string[]): number[] {
  return tokens.map((_, i) => i);
}

/** Axis settings that label position i with tokens[i], thinned to about maxTicks labels. */
export function tokenAxis(tokens: readonly string[], maxTicks = 60) {
  const step = Math.max(1, Math.ceil(tokens.length / maxTicks));
  const tickvals = positions(tokens).filter((i) => i % step === 0);
  return {
    type: "linear" as const,
    tickmode: "array" as const,
    tickvals,
    ticktext: tickvals.map((i) => tokens[i]),
    showgrid: false,
    zeroline: false,
  };
}

/** Hover labels: the token with its position, so repeats can be told apart. */
export function hoverLabels(tokens: readonly string[]): string[] {
  return tokens.map((t, i) => `${t} (position ${i})`);
}
