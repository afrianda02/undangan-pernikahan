function PatternDivider({ className = "" }) {
  return <div className={"pattern-divider " + className} aria-hidden="true" />;
}

function PatternFlower({ className = "" }) {
  return <div className={"pattern-flower " + className} aria-hidden="true" />;
}

function PatternFrame() {
  return (
    <React.Fragment>
      <span className="pattern-side pattern-side-left" aria-hidden="true" />
      <span className="pattern-side pattern-side-right" aria-hidden="true" />
      <span className="pattern-corner corner-tl" aria-hidden="true"><span className="pattern-corner-art" /></span>
      <span className="pattern-corner corner-tr" aria-hidden="true"><span className="pattern-corner-art" /></span>
      <span className="pattern-corner corner-bl" aria-hidden="true"><span className="pattern-corner-art" /></span>
      <span className="pattern-corner corner-br" aria-hidden="true"><span className="pattern-corner-art" /></span>
    </React.Fragment>
  );
}
