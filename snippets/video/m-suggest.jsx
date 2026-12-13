// Drawings for the guide's "m-suggest" section, one per step.
// Made by docs-site/scripts/drawings.mjs from RN Video's tester guide (build 0.1 (9)). Don't edit by hand.

// m5-1: Start it
export const M5_1 = () => (
  <div className="rn-shot not-prose">
    {" "}
    <div className="frag" role="img" aria-label="Suggestions, with the line about what it does and a Suggest moments button">{" "}
      <span className="k">Suggestions</span>
      {" "}
      <span className="sm mu">Suggest moments looks through the video for saves and goalie action you didn't mark. Nothing leaves this Mac.</span>
      {" "}
      <span className="b sm p tap">Suggest moments</span>
      {" "}</div>
    {" "}
  </div>
);

// m5-2: Keep or skip each one
// This export alone is copied from build 0.1 (16), #m5-2, with convert.mjs; the build 9 exports elsewhere stay unchanged.
export const M5_2 = () => (
  <div className="rn-shot not-prose">
    {" "}
    <div className="frag" role="img" aria-label="24 suggestions, best first. Then Keep it as, with Save (S), Goal for (G) and the other kinds, Player moment (P), Skip (⌫) and Look closer">{" "}
      <span className="sm mu">24 suggestions, best first. Pick one to watch it, then pick what happened to keep it. K keeps it as a save, and ⌫ skips it.</span>
      {" "}
      <span className="k">Keep it as</span>
      {" "}
      <div className="chips">
        <span className="chip on tap">Save (S)</span>
        <span className="chip">Goal for (G)</span>
        <span className="chip">Goal against (A)</span>
        <span className="chip">Other</span>
        <span className="chip">Turnover</span>
        <span className="chip">Player moment (P)</span>
      </div>
      {" "}
      <div className="side-btns">
        <span className="b sm g">Skip (⌫)</span>
        <span className="b sm g">Look closer</span>
      </div>
      {" "}</div>
    {" "}
  </div>
);
