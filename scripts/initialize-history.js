import {
    getEvents,
    getTickets
} from "../src/demo.js";

import { saveToCsv } from "../src/history.js";

async function initializeHistory() {
    console.log("Fetching demo games...");

    const events = await getEvents();

    console.log(`Found ${events.length} games.`);

    let recordsAdded = 0;
    let successfulGames = 0;

    for (const [index, event] of events.entries()) {
        console.log(
            `[${index + 1}/${events.length}] ${event.name}`
        );

        try {
            const sections = await getTickets(event.id);

            await saveToCsv(event.name, sections);

            recordsAdded += sections.length;
            successfulGames++;
        } catch (error) {
            console.error(
                `Failed to process ${event.name}:`,
                error.message
            );
        }
    }

    console.log("");
    console.log("History collection completed.");
    console.log(`Successful games: ${successfulGames}/${events.length}`);
    console.log(`Records added: ${recordsAdded}`);

    if (successfulGames !== events.length) {
        process.exitCode = 1;
    }
}

initializeHistory().catch(error => {
    console.error("History collection failed:", error.message);
    process.exitCode = 1;
});