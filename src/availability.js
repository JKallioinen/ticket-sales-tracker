// Calculate availability percentage
export function calculatePercentage(available, total) {
    return total > 0
        ? Number((available / total * 100).toFixed(1))
        : 0;
}

// Count available and total seats
export function countSeats(groups) {
    if (!Array.isArray(groups)) {
        throw new Error("Unexpected ticket data format");
    }

    let total = 0;
    let available = 0;

    for (const group of groups) {
        if (!Array.isArray(group)) {
            continue;
        }

        for (const item of group) {
            const status = item?.Ticket?.status;

            if (status) {
                total++;

                if (status === "Open") {
                    available++;
                }
            }
        }
    }

    return {
        available,
        total,
        percentage: calculatePercentage(available, total)
    };
}

// Calculate combined availability
export function calculateTotals(sections) {
    const available = sections.reduce(
        (sum, section) => sum + section.available,
        0
    );

    const seats = sections.reduce(
        (sum, section) => sum + section.total,
        0
    );

    return {
        available,
        seats,
        percentage: calculatePercentage(available, seats)
    };
}