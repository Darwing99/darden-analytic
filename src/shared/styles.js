export const colors = {
  bg: "#0B0F14",
  surface: "#121821",
  surface2: "#182230",
  line: "#233042",
  text: "#E8ECF1",
  muted: "#8B98A8",
  teal: "#4FD1C5",
  amber: "#F5A623",
  blue: "#5B9DF9",
  violet: "#B18CFF",
};

export const globalStyles = `
  .da-root{
    --bg:#0B0F14;
    --surface:#121821;
    --surface-2:#182230;
    --line:#233042;
    --text:#E8ECF1;
    --muted:#8B98A8;
    --teal:#4FD1C5;
    --amber:#F5A623;
    --blue:#5B9DF9;
    --violet:#B18CFF;
    background:var(--bg);
    color:var(--text);
    font-family:'Inter',sans-serif;
    line-height:1.6;
  }
  .da-root h1,.da-root h2,.da-root h3,.da-root h4{
    font-family:'Space Grotesk',sans-serif;font-weight:600;letter-spacing:-0.01em;
  }
  .da-root .mono{font-family:'JetBrains Mono',monospace;}
  .da-root a{color:inherit;text-decoration:none;}
  .da-wrap{max-width:1120px;margin:0 auto;padding:0 28px;}
  .da-root a:focus-visible, .da-root button:focus-visible, .da-root input:focus-visible, .da-root textarea:focus-visible{
    outline:2px solid var(--teal); outline-offset:3px;
  }
  @media (prefers-reduced-motion: reduce){
    .da-root *{animation-duration:0.001ms !important; transition-duration:0.001ms !important;}
  }

  @keyframes daPulse{0%,100%{box-shadow:0 0 0 0 rgba(79,209,197,0);}50%{box-shadow:0 0 0 4px rgba(79,209,197,0.08);}}
  @keyframes fadeInDown{from{opacity:0;transform:translateY(-10px);}to{opacity:1;transform:translateY(0);}}
  @keyframes fadeInUp{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}
`;
