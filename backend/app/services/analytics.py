import numpy as np
import pandas as pd
from typing import List


def get_historical_prices(df: pd.DataFrame, days: int) -> pd.DataFrame:
    """Return the most recent *days* rows of the price DataFrame.
    The DataFrame is expected to have a column named ``close`` and a ``date`` column.
    """
    if days <= 0:
        raise ValueError("days must be a positive integer")
    # Ensure the DataFrame is sorted by date descending
    df_sorted = df.sort_values(by="date", ascending=False)
    return df_sorted.head(days).reset_index(drop=True)


def realized_volatility(df: pd.DataFrame) -> float:
    """Calculate annualized realized volatility from a DataFrame of closing prices.
    Uses daily log returns and scales by sqrt(252) trading days.
    """
    if "close" not in df.columns:
        raise ValueError("DataFrame must contain a 'close' column")
    # Compute daily log returns
    returns = pd.Series(df["close"]).pct_change().dropna()
    if returns.empty:
        raise ValueError("Not enough data to compute volatility")
    vol_daily = returns.apply(lambda r: np.log(1 + r)).std()
    # Annualize
    return float(vol_daily * (252 ** 0.5))


def correlation(df_a: pd.DataFrame, df_b: pd.DataFrame) -> float:
    """Compute Pearson correlation of daily returns between two tickers.
    Both DataFrames must have ``date`` and ``close`` columns.
    """
    # Align on dates
    merged = pd.merge(df_a[['date', 'close']], df_b[['date', 'close']], on='date', suffixes=('_a', '_b'))
    if merged.empty:
        raise ValueError("No overlapping dates for correlation calculation")
    ret_a = merged['close_a'].pct_change().dropna()
    ret_b = merged['close_b'].pct_change().dropna()
    # Align returns after dropping NaNs
    ret_a, ret_b = ret_a.align(ret_b, join='inner')
    if ret_a.empty:
        raise ValueError("Insufficient data for correlation")
    return float(ret_a.corr(ret_b))
