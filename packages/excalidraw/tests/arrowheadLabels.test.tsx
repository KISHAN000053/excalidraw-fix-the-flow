import type { ExcalidrawArrowElement } from "@excalidraw/element/types";

import { Excalidraw } from "../index";
import { API } from "./helpers/api";
import { UI } from "./helpers/ui";
import { fireEvent, render, screen, togglePopover, within } from "./test-utils";

describe("arrowhead position labels", () => {
  beforeEach(async () => {
    await render(<Excalidraw handleKeyboardGlobally={true} />);
    UI.createElement("arrow", { x: 100, y: 100, size: 100 });
  });

  it("provides human readable accessible and hover names for both ends", () => {
    const start = screen.getByRole("button", { name: "Start arrowhead" });
    const end = screen.getByRole("button", { name: "End arrowhead" });

    expect(start).toHaveAttribute("title", "Start arrowhead");
    expect(end).toHaveAttribute("title", "End arrowhead");
  });

  it("names each picker and modifies only the intended arrow end", () => {
    const selected = () => API.getSelectedElement() as ExcalidrawArrowElement;
    const initialEnd = selected().endArrowhead;

    togglePopover("Start arrowhead");
    const start = screen.getByRole("dialog", { name: "Start arrowhead" });
    fireEvent.click(within(start).getByRole("button", { name: "Triangle" }));

    expect(selected().startArrowhead).toBe("triangle");
    expect(selected().endArrowhead).toBe(initialEnd);

    fireEvent.keyDown(start, { key: "Escape" });
    togglePopover("End arrowhead");
    const end = screen.getByRole("dialog", { name: "End arrowhead" });
    fireEvent.click(within(end).getByRole("button", { name: "None" }));

    expect(selected().startArrowhead).toBe("triangle");
    expect(selected().endArrowhead).toBe(null);
  });
});
