import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { FormField } from "./form-field";

describe("FormField", () => {
  it("wires label, hint, and error ids to the control", () => {
    const html = renderToStaticMarkup(
      <FormField
        id="email"
        label="Email"
        hint="Use your account email"
        error="Enter a valid email"
        required
      >
        {(field) => <input {...field} name="email" />}
      </FormField>,
    );

    expect(html).toContain('for="email"');
    expect(html).toContain('id="email"');
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('aria-describedby="email-hint email-error"');
    expect(html).toContain('id="email-hint"');
    expect(html).toContain('id="email-error"');
    expect(html).toContain('role="alert"');
  });

  it("does not mark valid controls invalid", () => {
    const html = renderToStaticMarkup(
      <FormField id="name" label="Name">
        {(field) => <input {...field} name="name" />}
      </FormField>,
    );

    expect(html).toContain('aria-invalid="false"');
    expect(html).not.toContain("aria-describedby");
  });
});
