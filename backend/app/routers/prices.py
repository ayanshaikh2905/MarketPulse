from fastapi import APIRouter, HTTPException, Query
from typing import List

from ..services.data_fetcher import fetch_adjusted_close
from ..services.analytics import get_historical_prices
from ..models.schemas import PriceResponse

router = APIRouter()

@router.get("/{ticker}", response_model=PriceResponse)
async def get_prices(
    ticker: str,
    days: int = Query(7, ge=1, le=365, description="Number of days of history to return"),
):
    """Return historical closing prices for a ticker.
    The endpoint fetches up to 30 days of data from yfinance and slices the most recent *days* entries.
    """
    try:
        raw_df = fetch_adjusted_close(ticker, period="30d")
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
    try:
        sliced = get_historical_prices(raw_df, days)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
    price_list = [{"date": row["date"].strftime("%Y-%m-%d"), "close": row["close"]} for _, row in sliced.iterrows()]
    return PriceResponse(ticker=ticker.upper(), days=days, prices=price_list)
