"use server";

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function getEnforcementActions() {
    try {
        const actions = await prisma.enforcementAction.findMany({
            orderBy: { date: 'desc' },
            take: 20
        });
        
        // Convert to plain objects to pass back to Client/Server components seamlessly
        return {
            success: true,
            data: actions.map(action => ({
                id: action.id,
                company: action.company,
                regulator: action.regulator,
                penaltyAmt: action.penaltyAmount,
                penalty: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(action.penaltyAmount),
                reason: action.reason,
                date: new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric' }).format(action.date),
                riskLevel: action.riskLevel
            }))
        };
    } catch (e) {
        console.error("Error fetching enforcement actions", e);
        return { success: false, data: [] };
    }
}
