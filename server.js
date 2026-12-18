import express from "express";

import {
    getEvents,
    getTickets
} from "./src/demo.js";

import { calculateTotals } from "./src/availability.js";
import { saveToCsv } from "./src/history.js";

const app = express();
const PORT = 3000;

app.use(express.static("public"));

app.get("/api/config", (req, res) => {
    res.json({
        demoMode: true
    });
});

app.get("/api/events", async (req, res) => {
    try {
        res.json(await getEvents());
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to fetch events"
        });
    }
});

app.get("/api/tickets/:eventId", async (req, res) => {
    try {
        const events = await getEvents();

        const event = events.find(
            event => event.id === req.params.eventId
        );

        if (!event) {
            return res.status(404).json({
                error: "Event not found"
            });
        }

        const sections = await getTickets(event.id);
        const total = calculateTotals(sections);

        await saveToCsv(event.name, sections);

        res.json({
            sections,
            total
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Failed to fetch ticket availability"
        });
    }
});

app.listen(PORT, "127.0.0.1", () => {
    console.log(
        `Server running at http://localhost:${PORT}`
    );

    console.log("Mode: DEMO");
});