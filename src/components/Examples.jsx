import { EXAMPLES } from "../data.js";
import { useState } from "react";
import Btn from "./Btn.jsx";
export default function Examples() {
  const [selectedBtn, setSelectedBtn] = useState();
  function handleClicker(event) {
    setSelectedBtn(event);
  }

  let content = "Please Select a Topic!";
  if (selectedBtn) {
    content = (
      <div id="tab-content">
        <h3>{EXAMPLES[selectedBtn].title}</h3>
        <p>{EXAMPLES[selectedBtn].description}</p>
        <pre>
          <code>{EXAMPLES[selectedBtn].code}</code>
        </pre>
      </div>
    );
  }

  return (
    <>
      <section id="examples">
        <h2>Examples</h2>
        <menu>
          {Object.keys(EXAMPLES).map((key) => (
            <Btn
              label={EXAMPLES[key].title}
              onClick={() => handleClicker(key)}
              isActive={selectedBtn === key}
            />
          ))}
        </menu>
      </section>
      {content}
    </>
  );
}
