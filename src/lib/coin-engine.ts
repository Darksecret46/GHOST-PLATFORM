/** * ==========================================
 * 1. THE CALCULATION ENGINE (lib/coin-engine.ts)
 * ==========================================
 * Strictly follows the 35-500 KES cycle in 5 KES increments.
 * Logic: 35(50), 40(70), 45(80), 50(90), 55(100), 60(120).
 * Others: 2x Multiplier. 
 * High Value: 200+ gets a flat +50 Bonus.
 */
export function calculateCoins(amountPaid: number): number {
  if (amountPaid < 35) return 0;

  let totalCoins = 0;
  const fixedTiers: Record<number, number> = {
    35: 50, 40: 70, 45: 80, 50: 90, 55: 100, 60: 120
  };

  // Apply trend logic or standard 2x multiplier
  totalCoins = fixedTiers[amountPaid] || (amountPaid * 2);

  // Apply the "Whale Bonus" for 200 KES and above
  if (amountPaid >= 200) {
    totalCoins += 50;
  }

  return totalCoins;
}
