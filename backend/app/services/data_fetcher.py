import yfinance as yf
import pandas as pd
from typing import List

def fetch_adjusted_close(ticker: str, period: str = "30d") -> pd.DataFrame:
    """Fetch adjusted close price data for a ticker.
    Args:
        ticker: Stock ticker symbol.
        period: Period string accepted by yfinance (e.g., "7d", "30d").
    Returns:
        DataFrame with Date index and a single column "close".
    Raises:
        ValueError: If yfinance returns empty data.
    """
    data = yf.download(tickers=ticker, period=period, interval="1d", progress=False)
    if data.empty:
        raise ValueError(f"No data found for ticker {ticker}")
    
    # Handle yfinance >= 0.2.40 where columns might be MultiIndex (Price, Ticker)
    if isinstance(data.columns, pd.MultiIndex):
        data.columns = data.columns.get_level_values(0)

    # Use 'Adj Close' if available, otherwise 'Close'
    col_name = "Adj Close" if "Adj Close" in data.columns else "Close"
    
    if col_name not in data.columns:
         raise ValueError(f"Could not find '{col_name}' in yfinance response. Columns: {data.columns}")

    df = data[[col_name]].reset_index().rename(columns={col_name: "close"})
    # Ensure date is standard
    if 'Date' in df.columns:
        df = df.rename(columns={'Date': 'date'})
    else:
        # If reset_index didn't result in 'Date' (checked above), rename index
        df.columns = [x.lower() for x in df.columns]

    return df
