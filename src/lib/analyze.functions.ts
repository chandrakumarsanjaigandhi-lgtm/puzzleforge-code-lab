import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const analyzeFeature = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z.object({
      feature: z.string().trim().min(20).max(4000),
      jurisdictions: z.array(z.enum(["EU", "IN", "US"])).min(2),
      amendments: z.array(z.string()).max(20),
    }).parse(d),
  )
  .handler(async ({ data }) => {
    const { runAnalysis } = await import("./analyze.server");
    try {
      return await runAnalysis(data.feature, data.jurisdictions, data.amendments);
    } catch (e) {
      console.error("analysis failed", e);
      return { sections: [], analysis: null, rejected: [] as string[], error: "The analysis engine failed. Please try again." };
    }
  });
