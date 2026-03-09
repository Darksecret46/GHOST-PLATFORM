import { Prisma } from "@prisma/client";

export type Bot = Prisma.BotGetPayload<Record<string, never>>;
export type User = Prisma.UserGetPayload<object> & {
  bots?: Bot[];
  transactions?: Transaction[];
};

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  type: string;
  status?: string;
  reference?: string;
  description?: string;
  kesAmount?: number | null;
  createdAt: Date;
}

export interface LeaderboardEntry {
  id: string;
  displayName: string;
  activeBots: number;
}
