// src/lib/analyze-sticky-buyers.ts
import { z } from "zod";

const USDC = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";
const USDT = "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB";
const WSOL = "So11111111111111111111111111111111111111112";

const MIN_USD = 100;
const MAX_PAGES = 15;           // ~1500 recent swaps
const MAX_HOLDERS_TO_CHECK = 400;

const InputSchema = z.object({
  mint: z.string().trim().min(32).max(64),
  topN: z.number().optional().default(50),
});

export type Grade = "A+" | "A" | "B" | "C" | "D" | "F";

export interface StickyBuyerAnalysis {
  mint: string;
  tokenPriceUsd: number;
  solPriceUsd: number;
  scannedTransactions: number;
  oldestScannedTimestamp: number | null;
  reachedWindowEnd: boolean;
  excludedLpLike: number;
  grade: Grade;
  gradeScore: number;
  gradeReason: string;
  buckets: {
    "1d": BucketResult;
    "2d": BucketResult;
    "7d": BucketResult;
  };
}

interface BucketResult {
  qualifyingBuyers: number;
  stillHolding: number;
  buyers: Array<{
    address: string;
    usdBought: number;
    currentUsd: number;
  }>;
}

interface HeliusTx { /* ... same as before */ }

// ─────────────────────────────────────────────────────────────
// Main exported function
// ─────────────────────────────────────────────────────────────
export async function analyzeStickyBuyers(
  mint: string,
  heliusApiKey: string
): Promise<StickyBuyerAnalysis> {
  // ... (full implementation - I can provide the complete cleaned version)
}
