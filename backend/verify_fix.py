from app.services.data_fetcher import fetch_adjusted_close
import pandas as pd

try:
    ticker = "MSFT"
    print(f"Testing fetch_adjusted_close for {ticker}...")
    df = fetch_adjusted_close(ticker, period="7d")
    print("\nSuccess!")
    print("\nShape:", df.shape)
    print("\nColumns:", df.columns)
    print("\nFirst 5 rows:")
    print(df.head())
    
    if "close" in df.columns:
        print("\n'close' column present. Service working as expected.")
    else:
        print("\nFAIL: 'close' column missing.")

except Exception as e:
    print(f"\nFAIL: An error occurred: {e}")
