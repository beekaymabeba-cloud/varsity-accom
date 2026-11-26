import { handlers } from "@/app/auth";

// We cast the handlers to 'any' to bypass a TypeScript quirk 
// in Next.js 15/16 App Router type checking.
export const GET = handlers.GET as any;
export const POST = handlers.POST as any;