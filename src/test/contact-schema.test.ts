import { describe, expect, it } from "vitest";

import { contactSubmissionSchema } from "@/lib/contact-schema";

describe("contact submission validation", () => {
  it("accepts a complete message with a valid email address", () => {
    const result = contactSubmissionSchema.safeParse({
      name: "Alex Example",
      email: "alex@example.com",
      subject: "Portfolio question",
      message: "I would like to connect about your project.",
      website: "",
    });

    expect(result.success).toBe(true);
  });

  it("rejects an invalid email address and a too-short message", () => {
    const result = contactSubmissionSchema.safeParse({
      name: "Alex Example",
      email: "not-an-email",
      subject: "Hi",
      message: "Short",
      website: "",
    });

    expect(result.success).toBe(false);
  });
});