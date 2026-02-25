import { useEffect, useState } from "react";

export default function TerminalHeader() {
  const text = "github-profile-finder";
  const [display, setDisplay] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplay(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <h1 className="terminal">
      $ {display}
      <span className="cursor">_</span>
    </h1>
  );
}