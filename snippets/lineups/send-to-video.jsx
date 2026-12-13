// Made by drawings.mjs --additive. Don't edit generated files by hand.
// D5: design-only assets; insert into a how-to only after the feature ships.
// RINKLINK §13 screen wording approved 2026-12-08; source SHA-256 3132adea3ab17ab14512f6eb31f3525e17deadf1281b2fd298d027834d6ef03e.
// Fixture SHA-256 14ec6826a4face8241d68b8ca05d4c9b5a4bd95799f75481b2b5c260d64ca41f.
// Empty prose slot: copy owner supplies the approved steps.
// Empty screen slots: L1 selection and L2 review await their approved screen sources.

// scripts/fixtures/send-to-video.html#send-to-video; RINKLINK §13 approved screen words
export const SendToVideo = () => (
  <div className="rn-lshot rn-handoff-shot not-prose">
    {" "}
    <div className="appfrag" role="img" aria-label="Send to RN Video">{" "}
      <div className="pb">Send to RN Video</div>
      {" "}
      <span className="rn-s">Sends what you ticked to RN Video on a device beside you.</span>
      {" "}</div>
    {" "}
  </div>
);

// scripts/fixtures/send-to-video.html#receive-from-lineups; RINKLINK §13 approved screen words
export const ReceiveFromLineups = () => (
  <div className="rn-shot rn-handoff-shot not-prose">
    {" "}
    <div className="frag" role="img" aria-label="Receive from Lineups">{" "}
      <span className="k">Receiving</span>
      {" "}
      <div className="big mn">K7QM</div>
      {" "}
      <span className="cap">In Lineups on the phone, tap Send to RN Video and pick K7QM.</span>
      {" "}
      <div className="side-btns">
        <span className="b sm g">New tag</span>
        <span className="b sm g">Cancel</span>
      </div>
      {" "}</div>
    {" "}
  </div>
);
