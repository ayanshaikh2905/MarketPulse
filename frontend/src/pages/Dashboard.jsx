import { useState } from 'react';
import { LayoutDashboard } from 'lucide-react';
import TickerInput from '../components/TickerInput';
import PriceChart from '../components/PriceChart';
import VolatilityCard from '../components/VolatilityCard';
import CorrelationResult from '../components/CorrelationResult';
import ErrorBanner from '../components/ErrorBanner';
import { fetchPrices, fetchVolatility, fetchCorrelation } from '../api/marketApi';

const Dashboard = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [priceData, setPriceData] = useState([]);
    const [volatilityData, setVolatilityData] = useState(null);
    const [correlationData, setCorrelationData] = useState(null);
    const [currentTicker, setCurrentTicker] = useState(null);

    const handleSearch = async (input, days) => {
        setLoading(true);
        setError(null);
        setPriceData([]);
        setVolatilityData(null);
        setCorrelationData(null);

        // Parse tickers
        const tickers = input.split(',').map(t => t.trim().toUpperCase()).filter(t => t);

        if (tickers.length === 0) {
            setError("Please enter a valid ticker.");
            setLoading(false);
            return;
        }

        const primaryTicker = tickers[0];
        setCurrentTicker(primaryTicker);

        try {
            // Always fetch prices and volatility for primary ticker
            const [priceRes, volRes] = await Promise.all([
                fetchPrices(primaryTicker, days),
                fetchVolatility(primaryTicker)
            ]);

            setPriceData(priceRes.prices);
            setVolatilityData(volRes.realized_volatility);

            // If second ticker exists, fetch correlation
            if (tickers.length >= 2) {
                const secondaryTicker = tickers[1];
                const corrRes = await fetchCorrelation(primaryTicker, secondaryTicker, days);
                setCorrelationData(corrRes);
            }

        } catch (err) {
            console.error(err);
            setError(err.message || "An unexpected error occurred.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-8">
            <header className="flex items-center gap-3 mb-10 border-b border-white/5 pb-6">
                <div className="bg-primary/20 p-2 rounded-lg">
                    <LayoutDashboard className="w-6 h-6 text-primary" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                        MarketPulse
                    </h1>
                    <p className="text-sm text-secondary">Real-time Market Analytics</p>
                </div>
            </header>

            <main>
                <TickerInput onSearch={handleSearch} isLoading={loading} />

                <ErrorBanner message={error} />

                {(priceData.length > 0) && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="lg:col-span-2">
                            <PriceChart data={priceData} />
                        </div>

                        <div className="flex flex-col gap-6">
                            <VolatilityCard volatility={volatilityData} ticker={currentTicker} />
                            <CorrelationResult data={correlationData} />
                        </div>
                    </div>
                )}

                {!loading && priceData.length === 0 && !error && (
                    <div className="text-center py-20 text-zinc-600 border border-dashed border-white/5 rounded-xl">
                        Enter a stock ticker above to begin analysis.
                    </div>
                )}
            </main>
        </div>
    );
};

export default Dashboard;
