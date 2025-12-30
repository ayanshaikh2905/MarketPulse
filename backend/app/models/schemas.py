from pydantic import BaseModel, Field
from typing import List, Optional

class PriceResponse(BaseModel):
    ticker: str = Field(..., description="Stock ticker symbol")
    days: int = Field(..., description="Number of days of history returned")
    prices: List[dict] = Field(..., description="List of price points with date and close")

class VolatilityResponse(BaseModel):
    ticker: str = Field(..., description="Stock ticker symbol")
    realized_volatility: float = Field(..., description="Annualized realized volatility")

class CorrelationRequest(BaseModel):
    ticker_a: str = Field(..., description="First stock ticker")
    ticker_b: str = Field(..., description="Second stock ticker")
    days: Optional[int] = Field(30, description="Period for historical data, default 30 days")

class CorrelationResponse(BaseModel):
    ticker_a: str = Field(..., description="First stock ticker")
    ticker_b: str = Field(..., description="Second stock ticker")
    correlation: float = Field(..., description="Pearson correlation coefficient of daily returns")
