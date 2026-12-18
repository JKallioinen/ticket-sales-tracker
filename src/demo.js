import { calculatePercentage } from "./availability.js";

// Fictional events for demonstration purposes
const events = [
    { id: "demo1", name: "Demo Game 1" },
    { id: "demo2", name: "Demo Game 2" },
    { id: "demo3", name: "Demo Game 3" }
];

// Synthetic seating capacity and availability
const sections = [
    { name: "D2", total: 180, available: 24 },
    { name: "D3", total: 220, available: 12 },
    { name: "D4", total: 180, available: 45 },

    { name: "A1", total: 150, available: 60 },
    { name: "A2", total: 200, available: 15 },
    { name: "A3", total: 200, available: 8 },
    { name: "A4", total: 150, available: 72 },

    { name: "B2", total: 240, available: 95 },
    { name: "B3", total: 240, available: 110 },

    { name: "E1", total: 160, available: 20 },
    { name: "E2", total: 180, available: 30 },
    { name: "E3", total: 200, available: 10 },
    { name: "E4", total: 180, available: 85 },
    { name: "E5", total: 160, available: 100 },

    { name: "C1", total: 120, available: 75 },
    { name: "C4", total: 120, available: 90 }
];

const availabilityFactors = {
    demo1: 1,
    demo2: 1.8,
    demo3: 0.3
};

export async function getEvents() {
    return events;
}

export async function getTickets(eventId) {
    const factor = availabilityFactors[eventId];

    if (factor === undefined) {
        throw new Error("Demo event not found");
    }

    return sections.map(section => {
        const available = Math.min(
            section.total,
            Math.round(section.available * factor)
        );

        return {
            name: section.name,
            available,
            total: section.total,
            percentage: calculatePercentage(
                available,
                section.total
            )
        };
    });
}