import { describe, expect, it } from "vitest";
import { renderToString } from "react-dom/server";
import App from "../App.jsx";

describe("portfolio", () => {
  const html = renderToString(<App />);

  it("renders the intro", () => {
    expect(html).toContain("Shravan");
  });

  it("renders every section the nav links to", () => {
    for (const id of ["about", "skills", "likes", "projects", "education", "contact"]) {
      expect(html).toContain(`id="${id}"`);
    }
  });
});
