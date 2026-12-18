const eventSelect = document.getElementById("event-select");
const results = document.getElementById("results");
const dashboard = document.getElementById("dashboard");
const statusMessage = document.getElementById("status-message");

let latestRequestId = 0;

const numberFormatter = new Intl.NumberFormat("en-US");

// Display a loading, information or error message
function setStatus(message, isError = false) {
    statusMessage.textContent = message;
    statusMessage.classList.toggle("error", isError);
}

// Load application configuration
async function loadConfig() {
    const modeBadge = document.getElementById("mode-badge");

    try {
        const response = await fetch("/api/config");

        if (!response.ok) {
            throw new Error("Failed to load configuration");
        }

        const config = await response.json();

        if (typeof config.demoMode !== "boolean") {
            throw new Error("Invalid configuration");
        }

        modeBadge.textContent =
            config.demoMode ? "Demo mode" : "Live mode";

        document.getElementById("demo-banner").hidden =
            !config.demoMode;

    } catch (error) {
        console.error(error);
        modeBadge.textContent = "Mode unknown";
    }
}

// Load available games
async function loadEvents() {
    eventSelect.disabled = true;

    try {
        const response = await fetch("/api/events");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const events = await response.json();

        if (!Array.isArray(events)) {
            throw new Error("Unexpected event data format");
        }

        eventSelect.replaceChildren();

        const placeholder = document.createElement("option");

        placeholder.value = "";
        placeholder.selected = true;
        placeholder.disabled = true;

        placeholder.textContent = events.length
            ? "Choose a game..."
            : "No games available";

        eventSelect.appendChild(placeholder);

        for (const event of events) {
            const option = document.createElement("option");

            option.value = event.id;
            option.textContent = event.name;

            eventSelect.appendChild(option);
        }

        eventSelect.disabled = events.length === 0;

        if (events.length === 0) {
            setStatus("No games are currently available.");
        }

    } catch (error) {
        console.error(error);

        eventSelect.replaceChildren(
            new Option("Failed to load games", "")
        );

        setStatus("Failed to load games.", true);
    }
}

// Load ticket availability for the selected game
async function loadTickets(eventId) {
    const requestId = ++latestRequestId;

    dashboard.hidden = true;

    setStatus("Loading ticket availability...");

    try {
        const response = await fetch(
            `/api/tickets/${encodeURIComponent(eventId)}`
        );

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        // Ignore outdated responses
        if (requestId !== latestRequestId) {
            return;
        }

        displayResults(data);

        dashboard.hidden = false;

        setStatus("Ticket availability updated.");

    } catch (error) {
        if (requestId !== latestRequestId) {
            return;
        }

        console.error(error);

        setStatus(
            "Failed to load ticket availability.",
            true
        );
    }
}

// Determine the availability colour
function getAvailabilityClass(percentage) {
    if (percentage < 10) {
        return "availability-low";
    }

    if (percentage < 25) {
        return "availability-medium-low";
    }

    if (percentage < 50) {
        return "availability-medium";
    }

    return "availability-high";
}

// Update the summary cards and progress bar
function updateSummary(total) {
    const unavailable = total.seats - total.available;

    document.getElementById("available-count").textContent =
        numberFormatter.format(total.available);

    document.getElementById("unavailable-count").textContent =
        numberFormatter.format(unavailable);

    document.getElementById("total-count").textContent =
        numberFormatter.format(total.seats);

    document.getElementById("overall-percentage").textContent =
        `${total.percentage.toFixed(1)}%`;

    document.getElementById("availability-progress").value =
        total.percentage;

    document.getElementById("availability-ratio").textContent =
        `${numberFormatter.format(total.available)} / ` +
        numberFormatter.format(total.seats);
}

// Create the section breakdown table
function createTable(sections) {
    const table = document.createElement("table");

    const headers = [
        "Section",
        "Available",
        "Unavailable",
        "Total",
        "Availability"
    ];

    const thead = table.createTHead();
    const headerRow = thead.insertRow();

    for (const header of headers) {
        const th = document.createElement("th");

        th.scope = "col";
        th.textContent = header;

        headerRow.appendChild(th);
    }

    const tbody = table.createTBody();

    for (const section of sections) {
        const row = tbody.insertRow();

        // Section name
        const sectionCell = document.createElement("th");
        sectionCell.scope = "row";

        const sectionLabel = document.createElement("span");

        sectionLabel.classList.add("section-name");

        const sectionLetter = section.name.charAt(0);

        if ("ABCDE".includes(sectionLetter) && sectionLetter) {
            sectionCell.classList.add(
                `section-${sectionLetter}`
            );
        }

        sectionLabel.textContent = section.name;

        sectionCell.appendChild(sectionLabel);
        row.appendChild(sectionCell);

        // Seat counts
        const values = [
            section.available,
            section.total - section.available,
            section.total
        ];

        for (const value of values) {
            const cell = row.insertCell();

            cell.textContent = numberFormatter.format(value);
        }

        // Availability percentage
        const percentageCell = row.insertCell();
        const percentageLabel = document.createElement("span");

        percentageLabel.classList.add(
            "availability-badge"
        );
        percentageCell.classList.add(
            getAvailabilityClass(section.percentage)
        );

        percentageLabel.textContent =
            `${section.percentage.toFixed(1)}%`;

        percentageCell.appendChild(percentageLabel);
    }

    return table;
}

// Display the dashboard
function displayResults(data) {
    if (!Array.isArray(data.sections) || !data.total) {
        throw new Error("Unexpected ticket data format");
    }

    updateSummary(data.total);

    const table = createTable(data.sections);

    results.replaceChildren(table);
}

// Handle game selection
eventSelect.addEventListener("change", () => {
    const eventId = eventSelect.value;

    if (eventId) {
        loadTickets(eventId);
    }
});

// Initialize the application
async function initialize() {
    await loadConfig();
    await loadEvents();
}

initialize();