import { describe, expect, it } from "vitest";
import { keepTitleWordsTogether } from "@/lib/text";

describe("keepTitleWordsTogether", () => {
  it("не даёт разорвать слово с дефисом", () => {
    expect(keepTitleWordsTogether("Plumbing e-commerce store")).toBe(
      "Plumbing e\u2011commerce store",
    );
  });

  it("держит тире при предыдущем слове", () => {
    expect(
      keepTitleWordsTogether("glb-doctor — glTF/GLB diagnostics"),
    ).toBe("glb\u2011doctor\u00A0— glTF/GLB diagnostics");
  });

  it("не трогает текст без дефисов", () => {
    expect(keepTitleWordsTogether("AI Job Radar")).toBe("AI Job Radar");
  });
});
