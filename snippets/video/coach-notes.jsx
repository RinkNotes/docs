// Made by drawings.mjs --additive. Don't edit generated files by hand.
// D6: approved tester-guide build 0.1 (16), source SHA-256 6e5ce6fd654f29c1f3fb103e555399d0dcc34f5dd42a9d41b8d3d1d1ed550ecc.
// New page prose/navigation are owned separately; these assets do not publish a page.

// video/docs/testers/index.html#m7-1: Make it a coach moment
export const CoachMoment = () => (
  <div className="rn-shot rn-coach-shot not-prose">
    {" "}
    <div className="frag" role="img" aria-label="The Coach (C) section in the picked moment: Good play and Could be better, a short note, and Draw on a frame (D in Look closer)">{" "}
      <span className="k">Coach (C)</span>
      {" "}
      <div className="chips">
        <span className="verd good tap">✓ Good play</span>
        <span className="verd better">↻ Could be better</span>
      </div>
      {" "}
      <div className="fbox sm" style={{ color: "var(--a-ghost)" }}>A short note, like: Strong first pass. #4 reads it early.</div>
      {" "}
      <span className="cap">Shown on the moment's card in the coach reel. Numbers are fine; names aren't.</span>
      {" "}
      <span className="b sm g">Draw on a frame (D in Look closer)</span>
      {" "}</div>
    {" "}
  </div>
);

// video/docs/testers/index.html#m7-2: Add a short note
export const CoachNote = () => (
  <div className="rn-shot rn-coach-shot not-prose">
    {" "}
    <div className="frag" role="img" aria-label="A coach note typed in: Strong first pass. #4 reads it early. With 37/140 under it">{" "}
      <span className="verd good">✓ Good play</span>
      {" "}
      <div className="fbox sm tap">Strong first pass. #4 reads it early.</div>
      {" "}
      <span className="cap" style={{ textAlign: "right" }}>37/140</span>
      {" "}</div>
    {" "}
  </div>
);

// video/docs/testers/index.html#m7-3: Draw on a frame
export const CoachFrameDrawing = () => (
  <div className="rn-shot rn-coach-shot not-prose">
    {" "}
    <div className="mac" role="img" aria-label="Drawing in Look closer: a green ring on one player, a dashed amber ring where he should be and a dashed arrow to it. The bar has Ring, Should be here, Arrow, Line, Zone and Label, Good, Better and Plain, Step 1, Undo, Redo, Delete and Done drawing">{" "}
      <div className="rn-s">{" "}
        <div className="tb">
          <span className="tl">
            <i></i>
            <i></i>
            <i></i>
          </span>
          RN Video</div>
        {" "}
        <div className="main" style={{ padding: ".8em 1.4em", flex: "1" }}>{" "}
          <div className="nav" style={{ minHeight: "1.6em" }}>
            <span>
              <b>Look closer</b>
              {" "}
              <span className="mn sm mu">P1 1:42 · Drawing on the picture</span>
            </span>
            <span className="l">Done (Esc)</span>
          </div>
          {" "}
          <div className="player" style={{ flex: "1", aspectRatio: "auto" }}>
            <div className="cam">
              <i className="circ"></i>
            </div>
            {" "}
            <i className="drawn" style={{ left: "38%", top: "42%", width: "8%", height: "24%" }}></i>
            {" "}
            <i className="drawn ghost" style={{ left: "58%", top: "38%", width: "8%", height: "24%" }}></i>
            {" "}
            <i className="darrow" style={{ left: "46%", top: "54%", width: "11%", transform: "rotate(-12deg)" }}></i>
          </div>
          {" "}
          <div style={{ display: "flex", gap: ".3em", flexWrap: "wrap" }} className="sm">
            <span className="b sm g">Ring</span>
            <span className="b sm g tap">Should be here</span>
            <span className="b sm g">Arrow</span>
            <span className="b sm g">Line</span>
            <span className="b sm g">Zone</span>
            <span className="b sm g">Label</span>
            <span className="b sm gs">Good</span>
            <span className="b sm g">Better</span>
            <span className="b sm g">Plain</span>
            <span className="b sm g">Step 1</span>
            <span className="b sm g">Undo</span>
            <span className="b sm g">Delete</span>
            <span className="b sm p">Done drawing</span>
          </div>
          {" "}</div>
        {" "}</div>
      {" "}</div>
    {" "}
  </div>
);

// video/docs/testers/index.html#m7-4: Colours and steps
export const CoachDrawingSteps = () => (
  <div className="rn-shot rn-coach-shot not-prose">
    {" "}
    <div className="frag" role="img" aria-label="Good, Better and Plain colours, Solid and Dashed, and Step 1 with Earlier step and Later step">{" "}
      <div className="side-btns">
        <span className="b sm gs tap">Good</span>
        <span className="b sm g">Better</span>
        <span className="b sm g">Plain</span>
      </div>
      {" "}
      <div className="side-btns">
        <span className="b sm g">Solid</span>
        <span className="b sm g">Dashed</span>
      </div>
      {" "}
      <span className="sm mu">Step 1 · Earlier step · Later step</span>
      {" "}</div>
    {" "}
  </div>
);

// video/docs/testers/index.html#m7-5: Make the coach reel
export const CoachReel = () => (
  <div className="rn-shot rn-coach-shot not-prose">
    {" "}
    <div className="frag" role="img" aria-label="The Coach reel card: Your coach moments, each with its note, held at every drawing as it appears step by step. 16:9. It isn't published.">{" "}
      <div className="mode on tap">
        <b>Coach reel</b>
        <span>Your coach moments, each with its note, held at every drawing as it appears step by step. 16:9. It isn't published.</span>
      </div>
      {" "}
      <span className="b sm p">Export coach reel…</span>
      {" "}</div>
    {" "}
  </div>
);

// video/docs/testers/index.html#m7-6: Only the coach moments
export const CoachMomentFilter = () => (
  <div className="rn-shot rn-coach-shot not-prose">
    {" "}
    <div className="frag" role="img" aria-label="Filters over the timeline: All, Look closer, Coach and Player moments, with Coach picked">{" "}
      <div className="chips">
        <span className="chip">All</span>
        <span className="chip">Look closer</span>
        <span className="chip on tap">Coach</span>
        <span className="chip">Player moments</span>
      </div>
      {" "}</div>
    {" "}
  </div>
);
