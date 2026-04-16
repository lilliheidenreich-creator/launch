import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createLead } from "./db";

export const appRouter = router({
  system: systemRouter,

  leads: router({
    requestAccess: publicProcedure
      .input(z.object({ email: z.string().email() }))
      .mutation(async ({ input }) => {
        try {
          return await createLead(input.email);
        } catch (error) {
          console.log(`[MOCK] Access requested: ${input.email}`);
          return { id: "mock-id", email: input.email, createdAt: new Date() };
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
