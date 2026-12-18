import { mkdir, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createObjectCsvWriter } from "csv-writer";

const dataDirectory = fileURLToPath(
    new URL("../data/", import.meta.url)
);

const filePath = fileURLToPath(
    new URL("../data/ticket_history.csv", import.meta.url)
);

const header = [
    { id: "timestamp", title: "timestamp" },
    { id: "event", title: "event" },
    { id: "section", title: "section" },
    { id: "available", title: "available" },
    { id: "total", title: "total" },
    { id: "percentage", title: "percentage" }
];

let writeQueue = Promise.resolve();

// Create the data directory and append records
async function writeRecords(records) {
    await mkdir(dataDirectory, { recursive: true });

    let append = false;

    try {
        const file = await stat(filePath);
        append = file.size > 0;
    } catch (error) {
        if (error.code !== "ENOENT") {
            throw error;
        }
    }

    const csvWriter = createObjectCsvWriter({
        path: filePath,
        fieldDelimiter: ";",
        header,
        append
    });

    await csvWriter.writeRecords(records);
}

// Save an availability snapshot
export function saveToCsv(
    eventName,
    sections,
    timestamp = new Date().toISOString()
) {
    const records = sections.map(section => ({
        timestamp,
        event: eventName,
        section: section.name,
        available: section.available,
        total: section.total,
        percentage: section.percentage
            .toString()
            .replace(".", ",")
    }));

    const operation = writeQueue.then(
        () => writeRecords(records)
    );

    writeQueue = operation.catch(() => {});

    return operation;
}