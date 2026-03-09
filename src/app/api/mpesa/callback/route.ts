import { NextResponse } from 'next/server';
import { creditUserAccount } from '@/app/actions/coin-actions';
import { prisma } from '@/lib/prisma';

interface MpesaCallbackItem {
  Name: string;
  Value?: string | number;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = body.Body.stkCallback;

    // ResultCode 0 means success
    if (result.ResultCode === 0) {
      const meta = result.CallbackMetadata.Item;
      const phoneItem = meta.find((i: MpesaCallbackItem) => i.Name === "PhoneNumber");
      const amountItem = meta.find((i: MpesaCallbackItem) => i.Name === "Amount");
      const receiptItem = meta.find((i: MpesaCallbackItem) => i.Name === "MpesaReceiptNumber");

      const phone = phoneItem ? phoneItem.Value : null;
      const amount = amountItem ? amountItem.Value : 0;
      const receipt = receiptItem ? receiptItem.Value : null;

      if (phone && receipt) {
        // Check if this transaction was already processed
        const existingTx = await prisma.transaction.findFirst({
          where: { description: { contains: String(receipt) } }
        });

        if (existingTx) {
          console.log(`Duplicate M-Pesa callback received for receipt: ${receipt}`);
          return NextResponse.json({ ResultCode: 0, ResultDesc: "Success (Duplicate)" });
        }

        // Credit user with coins based on pricing logic
        await creditUserAccount(String(phone), Number(amount), String(receipt));
        
        console.log(`Payment of ${amount} confirmed for ${phone}. Receipt: ${receipt}`);
      }
    }

    return NextResponse.json({ ResultCode: 0, ResultDesc: "Success" });
  } catch (error) {
    console.error("Mpesa Callback Error:", error);
    return NextResponse.json({ ResultCode: 1, ResultDesc: "Internal Server Error" }, { status: 500 });
  }
}
