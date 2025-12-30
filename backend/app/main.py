from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routers import prices, volatility, correlation

app = FastAPI(title="MarketPulse API", version="0.1.0")

# Allow any origin for development (React dev server)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(prices.router, prefix="/prices", tags=["Prices"])
app.include_router(volatility.router, prefix="/volatility", tags=["Volatility"])
app.include_router(correlation.router, prefix="/correlation", tags=["Correlation"])
