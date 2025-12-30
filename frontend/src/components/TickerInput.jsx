import { useState } from 'react';
import { Search } from 'lucide-react';

const TickerInput = ({ onSearch, isLoading }) => {
    const [tickerInput, setTickerInput] = useState('');
    const [days, setDays] = useState('30');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!tickerInput.trim()) return;
        onSearch(tickerInput, parseInt(days));
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end bg-surface p-6 rounded-xl border border-white/5 mb-8">
            <div className="flex-1 w-full">
                <label className="block text-sm font-medium text-secondary mb-2">Stock Ticker(s)</label>
                <div className="relative">
                    <input
                        type="text"
                        className="w-full bg-background border border-white/10 rounded-lg px-4 py-2 pl-10 focus:outline-none focus:border-primary text-white placeholder-zinc-600"
                        placeholder="e.g. AAPL or AAPL, MSFT"
                        value={tickerInput}
                        onChange={(e) => setTickerInput(e.target.value)}
                    />
                    <Search className="absolute left-3 top-2.5 w-5 h-5 text-secondary" />
                </div>
                <p className="text-xs text-secondary mt-1 ml-1">Comma separate for correlation (e.g. AAPL, MSFT)</p>
            </div>

            <div className="w-full md:w-32">
                <label className="block text-sm font-medium text-secondary mb-2">Period</label>
                <select
                    className="w-full bg-background border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary text-white"
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                >
                    <option value="7">7 Days</option>
                    <option value="30">30 Days</option>
                </select>
            </div>

            <button
                type="submit"
                disabled={isLoading || !tickerInput.trim()}
                className="w-full md:w-auto bg-primary hover:bg-blue-600 text-white font-medium py-2 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isLoading ? 'Analyzing...' : 'Analyze'}
            </button>
        </form>
    );
};

export default TickerInput;
