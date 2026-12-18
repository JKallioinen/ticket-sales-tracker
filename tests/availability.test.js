import { test } from "node:test";
import assert from "node:assert/strict";

import {
    calculatePercentage,
    countSeats,
    calculateTotals
} from "../src/availability.js";

// Percentage calculations

test("calculates availability percentage correctly", () => {
    assert.equal(calculatePercentage(25, 100), 25);
});

test("rounds percentage to one decimal place", () => {
    assert.equal(calculatePercentage(1, 3), 33.3);
});

test("returns zero when there are no seats", () => {
    assert.equal(calculatePercentage(0, 0), 0);
});

// Seat counting

test("counts only Open seats as available", () => {
    const groups = [
        [
            { Ticket: { status: "Open" } },
            { Ticket: { status: "Reserved" } },
            { Ticket: { status: "Blocked" } },
            { Ticket: { status: "Open" } }
        ]
    ];

    assert.deepEqual(countSeats(groups), {
        available: 2,
        total: 4,
        percentage: 50
    });
});

test("counts seats across multiple groups", () => {
    const groups = [
        [
            { Ticket: { status: "Open" } }
        ],
        [
            { Ticket: { status: "Open" } },
            { Ticket: { status: "Reserved" } }
        ]
    ];

    assert.deepEqual(countSeats(groups), {
        available: 2,
        total: 3,
        percentage: 66.7
    });
});

test("ignores items without ticket status", () => {
    const groups = [
        [
            {},
            { Ticket: {} },
            { Ticket: { status: "Open" } }
        ]
    ];

    assert.deepEqual(countSeats(groups), {
        available: 1,
        total: 1,
        percentage: 100
    });
});

test("handles empty seat data", () => {
    assert.deepEqual(countSeats([]), {
        available: 0,
        total: 0,
        percentage: 0
    });
});

test("rejects invalid ticket data", () => {
    assert.throws(
        () => countSeats(null),
        /Unexpected ticket data format/
    );
});

// Combined totals

test("calculates totals across seating sections", () => {
    const sections = [
        { name: "A1", available: 10, total: 20 },
        { name: "A2", available: 20, total: 80 }
    ];

    assert.deepEqual(calculateTotals(sections), {
        available: 30,
        seats: 100,
        percentage: 30
    });
});

test("handles an empty section list", () => {
    assert.deepEqual(calculateTotals([]), {
        available: 0,
        seats: 0,
        percentage: 0
    });
});