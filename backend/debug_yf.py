import yfinance as yf
import pandas as pd

try:
    ticker = "MSFT"
    print(f"Downloading data for {ticker}...")
    data = yf.download(tickers=ticker, period="7d", interval="1d", progress=False)
    print("\nShape:", data.shape)
    print("\nColumns:", data.columns)
    print("\nFirst 5 rows:")
    print(data.head())
    
    print("\nAttempting to access 'Adj Close'...")
    try:
        ac = data["Adj Close"]
        print("Success! Head:\n", ac.head())
    except KeyError as e:
        print(f"KeyError: {e}")

except Exception as e:
    print(f"An error occurred: {e}")
