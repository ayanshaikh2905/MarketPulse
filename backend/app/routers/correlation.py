from fastapi import APIRouter, HTTPException
from ..services.data_fetcher import fetch_adjusted_close
from ..services.analytics import correlation
from ..models.schemas import CorrelationRequest, CorrelationResponse

router = APIRouter()

@router.post("/", response_model=CorrelationResponse)
async def get_correlation(request: CorrelationRequest):
    """Compute Pearson correlation between two stocks over a specified period."""
    try:
        period_str = f"{request.days}d"
        # Fetch data for both tickers
        df_a = fetch_adjusted_close(request.ticker_a, period=period_str)
        df_b = fetch_adjusted_close(request.ticker_b, period=period_str)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

    try:
        corr_val = correlation(df_a, df_b)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

    return CorrelationResponse(
        ticker_a=request.ticker_a.upper(),
        ticker_b=request.ticker_b.upper(),
        correlation=corr_val
    )
