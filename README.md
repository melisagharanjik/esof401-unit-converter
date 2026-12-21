# Unit Converter

**ESOF401 — Software Deployment and Maintenance**

**Instructor:** Volkan Abur

## 1. Project Overview

Unit Converter is a web application developed for the ESOF401 Software Deployment and Maintenance final assignment.

The application provides a simple interface and a REST API for converting measurement units.

The project demonstrates container packaging with Docker, automated builds and tests with GitHub Actions, and application monitoring with Prometheus and Grafana.

## 2. Features

The application currently supports three conversion categories:

**Length**
- Centimeters (cm)
- Meters (m)
- Kilometers (km)

**Weight**
- Grams (g)
- Kilograms (kg)

**Temperature**
- Celsius (°C)
- Fahrenheit (°F)

Additional features include:

- Interactive web interface
- REST API for unit conversion
- Input validation
- Health check endpoint
- Structured JSON logging
- Automated unit tests

## 3. Technologies

- Next.js
- React
- TypeScript
- Tailwind CSS
- Node.js
- Vitest

## 4. Project Structure

```text
unit-converter/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── convert/
│   │   │       └── route.ts
│   │   ├── health/
│   │   │   └── route.ts
│   │   ├── page.tsx
│   │   └── layout.tsx
│   └── lib/
│       ├── converter.ts
│       ├── converter.test.ts
│       └── logger.ts
├── package.json
├── package-lock.json
└── README.md
```

## 5. Local Installation

### Requirements

- Node.js 24
- npm

### Install dependencies

```bash
npm ci
```

### Start the development server

```bash
npm run dev
```

Open the application in your browser:

http://localhost:3000

## 6. API Endpoints

### POST /api/convert

Converts a value between supported measurement units.

Example request:

```json
{
  "value": 250,
  "from": "cm",
  "to": "m",
  "category": "length"
}
```

Example response:

```json
{
  "category": "length",
  "value": 250,
  "from": "cm",
  "to": "m",
  "result": 2.5
}
```

Invalid input returns an HTTP 400 response.

### GET /health

Checks whether the application is responding.

Example response:

```json
{
  "status": "ok",
  "service": "unit-converter",
  "timestamp": "2026-12-12T16:00:00.000Z"
}
```

A successful health check returns HTTP 200.

## 7. Logging

The application uses structured JSON logging with three severity levels:

- INFO: Successful conversions
- WARN: Invalid requests or unsupported units
- ERROR: Unexpected server errors

Logs include a timestamp, severity level, service name, and descriptive message.

## 8. Automated Testing

Unit tests are implemented using Vitest.

Run all tests using:

```bash
npm test
```

The current test suite includes six tests covering successful conversions and invalid inputs.

Latest verified result:

**6 tests passed.**

## 9. Production Build

Create a production build using:

```bash
npm run build
```

Start the production server using:

```bash
npm run start
```

## 10. Deployment and Monitoring

The project uses Docker Compose to run the Unit Converter, Prometheus, and Grafana together. With Docker running, execute these commands from the repository root:

```bash
docker compose up -d --build
docker compose ps
```

| Service | Local address |
| --- | --- |
| Unit Converter | http://127.0.0.1:3001/ |
| Health check | http://127.0.0.1:3001/health |
| Application metrics | http://127.0.0.1:3001/metrics |
| Prometheus targets | http://127.0.0.1:9090/targets |
| Grafana | http://127.0.0.1:3000/ |

Open the Unit Converter and convert 250 cm to metres. The expected result is 2.5 m. The health endpoint should return HTTP 200.

Prometheus scrapes `http://app:3000/metrics` within the Compose network. Its Targets page should show the `unit-converter` job as `UP`. Open the provisioned Unit Converter dashboard in Grafana after sending conversion requests. The dashboard shows the request count and average response time by HTTP status.

The [GitHub Actions workflow](.github/workflows/ci.yml) runs Build, Test, and Package in order. The Package job builds the Docker image. [View the successful run on main](https://github.com/melisagharanjik/esof401-unit-converter/actions/runs/50768265291).

To stop the services and remove the Compose containers and network, run:

```bash
docker compose down
```

## 11. Academic Information

This project is developed for the Software Deployment and Maintenance (ESOF401) final assignment at Nişantaşı University.

**Academic Year:** 2026–2027

**Instructor:** Volkan Abur
