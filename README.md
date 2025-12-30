# MarketPulse

MarketPulse is a full-stack web application designed to provide market insights using real-time stock data. It focuses on volatility analysis, correlation between assets, and recent price trends.

## Tech Stack

### Backend
- **Python 3.x**
- **FastAPI**: High-performance web framework for building APIs.
- **yfinance**: Reliable open-source library to fetch market data from Yahoo Finance.
- **Pandas & NumPy**: For efficient data manipulation and vectorised analytics.
- **Pydantic**: For robust data validation and settings management.

### Frontend
- **React (Vite)**: Modern, fast build tool and library for UI.
- **TailwindCSS**: Utility-first CSS framework for rapid, beautiful UI development.
- **Chart.js**: For interactive and responsive price charts.
- **Lucide React**: Clean, consistent icon set.

## Project Structure

```
MarketPulse/
├── backend/
│   ├── app/
│   │   ├── services/    # Business logic (data fetching, analytics)
│   │   ├── routers/     # API endpoints
│   │   ├── models/      # Pydantic schemas
│   │   └── main.py      # Entry point
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── components/  # Reusable UI components
    │   ├── pages/       # Page layouts
    │   └── api/         # API integration
    └── package.json
```

## Setup Instructions

### Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   # Windows
   .\venv\Scripts\activate
   # Mac/Linux
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the server:
   ```bash
   uvicorn app.main:app --reload
   ```
   Server will start at `http://localhost:8000`.

### Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   App will open at `http://localhost:5173`.

## Features & API

- **Price History**: `GET /prices/{ticker}?days=7`
  - Fetches and visualizes adjusted close prices.
- **Volatility**: `GET /volatility/{ticker}`
  - Computes annualized realized volatility based on daily log returns.
- **Correlation**: `POST /correlation`
  - Calculates Pearson correlation coefficient between two tickers.

## Design Decisions

- **Architecture**: Separated `services` (logic) from `routers` (HTTP handling) to ensure testability and clean code separation.
- **No Database**: For this MVP, fetching live data on-demand avoids the complexity of data staleness and synchronization. `yfinance` caching mechanism is implicitly relied upon by the OS/network layer for short term, but a real app would use Redis.
- **FastAPI**: Chosen for its speed, automatic documentation (Swagger UI), and type safety with Pydantic.
- **Vite + Tailwind**: Selected for the best developer experience and modern performance standards.

## Trade-offs

- **Rate Limits**: Heavy reliance on `yfinance` (Yahoo API) may hit rate limits in production.
- **Error Handling**: Basic error handling is implemented. A production app would need more granular error codes and retry logic.
- **Testing**: Unit tests are set up structurally but full coverage is left for future work.
