from fastapi import APIRouter, HTTPException
from ..services.data_fetcher import fetch_adjusted_close
from ..services.analytics import realized_volatility
from ..models.schemas import VolatilityResponse

router = APIRouter()

@router.get("/{ticker}", response_model=VolatilityResponse)
async def get_volatility(ticker: str):
    """Compute annualized realized volatility for a ticker based on the last 30 days of data."""
    try:
        # Fetch enough data to get meaningful volatility (30 days default)
        df = fetch_adjusted_close(ticker, period="30d")
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
        
    try:
        vol = realized_volatility(df)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
        
    return VolatilityResponse(ticker=ticker.upper(), realized_volatility=vol)
