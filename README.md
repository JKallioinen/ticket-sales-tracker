# Ticket Sales Tracker

A web-based hockey ticket availability tracker originally developed to retrieve and analyse real-world ticketing data. The public portfolio version uses synthetic data to demonstrate the application's functionality without relying on an external ticketing service.

![Node.js](https://img.shields.io/badge/Node.js-22%2B-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)
![Tests](https://img.shields.io/badge/Unit_tests-10-blue)

## Preview

![Ticket Sales Tracker dashboard](screenshots/dashboard.png)

<details>
<summary>View additional screenshots</summary>

### Section breakdown

![Section-level availability](screenshots/section-breakdown.png)

### Mobile view

<img src="screenshots/mobile.png" width="300" alt="Mobile dashboard">

</details>

## Project Background

This project started as a personal tool to estimate attendance at local ice hockey games. I wanted to get a better understanding of how busy a game might be before deciding when to arrive and whether to travel by car.

The initial command-line prototype gradually evolved into a web application with a responsive dashboard, section-level statistics and historical data collection.

This public portfolio version uses fictional events and synthetic seating data, allowing the application to be tested without relying on an external ticketing service.

## Original Data Integration

The original implementation retrieved ticket availability information from an external ticketing platform.

The integration involved:

- Investigating network requests using browser developer tools.
- Identifying event and seating section identifiers.
- Extracting event information from HTML.
- Retrieving and processing structured JSON responses.
- Aggregating seat availability across multiple seating sections.
- Recording historical availability snapshots.

The public portfolio version uses synthetic data because permission to distribute the original third-party integration has not been confirmed.


## Features

- Interactive game selection
- Section-level ticket availability statistics
- Summary cards for available, unavailable and total tracked seats
- Overall availability progress bar
- Colour-coded seating sections and availability percentages
- Historical data collection in CSV format
- Separate script for collecting availability data across all events
- Responsive desktop and mobile layouts
- Loading states and error handling
- Automated unit tests for availability calculations

## Technologies

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express | REST API and static file serving |
| JavaScript | Application logic and DOM manipulation |
| HTML5 | User interface structure |
| CSS3 | Styling and responsive layout |
| CSV Writer | Historical data storage |
| Node.js Test Runner | Automated unit testing |

## Getting Started

### Prerequisites

- Node.js 22 or newer
- npm
- Git

### Installation

```bash
git clone https://github.com/JKallioinen/ticket-sales-tracker.git
cd ticket-sales-tracker
npm ci
```

### Running the Application

```bash
npm start
```

Open http://localhost:3000 in your browser and select one of the fictional games.

### Development Mode

```bash
npm run dev
```

### Collecting Historical Data

```bash
npm run history
```

Availability data is stored locally in `data/ticket_history.csv`.

Selecting a game in the dashboard also records an availability snapshot.

### Running Tests

```bash
npm test
```

The project includes 10 unit tests covering percentage calculations, seat counting, aggregated statistics and selected edge cases.

## Project Structure

```text
ticket-sales-tracker/
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── screenshots/
│   ├── dashboard.png
│   ├── mobile.png
│   └── section-breakdown.png
├── scripts/
│   └── initialize-history.js
├── src/
│   ├── availability.js
│   ├── demo.js
│   └── history.js
├── tests/
│   └── availability.test.js
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

The `data/` directory is created automatically when availability data is recorded.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/config` | Returns the application mode |
| GET | `/api/events` | Returns available events |
| GET | `/api/tickets/:eventId` | Returns availability statistics and saves a snapshot to a CSV file |

## Technical Design

The application separates data retrieval, availability calculations, historical data storage and presentation into dedicated modules.

This separation makes the calculation logic independently testable and allows the data source to be replaced without modifying the frontend.

The frontend also ignores outdated responses when users switch between games quickly, preventing older requests from overwriting the currently selected game's statistics.

## Limitations

- This public version uses synthetic data rather than live ticket availability.
- Unavailable seats do not necessarily represent sold tickets, as they may also include reserved or blocked seats.
- VIP sections are excluded.
- Historical data is stored locally rather than in a database.
- Demo availability values are static for each fictional event.

## What I Learned

Through this project, I gained practical experience in:

- Building and integrating REST APIs
- Processing and aggregating structured data
- Separating application responsibilities into modules
- Handling asynchronous requests and errors
- Implementing automated unit tests
- Designing responsive, data-driven user interfaces
- Refactoring an existing application into a more maintainable structure

## Development Approach

This is a personal project developed iteratively from an initial prototype. Generative AI was used as a development assistant for implementation, debugging, refactoring and exploring alternative solutions.