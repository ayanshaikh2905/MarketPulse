const API_BASE_URL = 'http://localhost:8000';

export const fetchPrices = async (ticker, days = 30) => {
    const response = await fetch(`${API_BASE_URL}/prices/${ticker}?days=${days}`);
    if (!response.ok) {
        const errorBody = await response.json();
        throw new Error(errorBody.detail || 'Failed to fetch prices');
    }
    return response.json();
};

export const fetchVolatility = async (ticker) => {
    const response = await fetch(`${API_BASE_URL}/volatility/${ticker}`);
    if (!response.ok) {
        const errorBody = await response.json();
        throw new Error(errorBody.detail || 'Failed to fetch volatility');
    }
    return response.json();
};

export const fetchCorrelation = async (tickerA, tickerB, days = 30) => {
    const response = await fetch(`${API_BASE_URL}/correlation`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ticker_a: tickerA, ticker_b: tickerB, days }),
    });
    if (!response.ok) {
        const errorBody = await response.json();
        throw new Error(errorBody.detail || 'Failed to fetch correlation');
    }
    return response.json();
};
