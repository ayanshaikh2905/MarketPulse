import { TrendingUp, Activity } from 'lucide-react';

const VolatilityCard = ({ volatility, ticker }) => {
    if (volatility === null) return null;

    // Format as percentage
    const volatilityPct = (volatility * 100).toFixed(2);

    // Interpretation
    let colorClass = "text-green-500";
    let label = "Low Volatility";

    if (volatility > 0.4) {
        colorClass = "text-red-500";
        label = "High Volatility";
    } else if (volatility > 0.2) {
        colorClass = "text-yellow-500";
        label = "Moderate Volatility";
    }

    return (
        <div className="bg-surface p-6 rounded-xl border border-white/5">
            <div className="flex items-center gap-2 mb-2 text-secondary">
                <Activity className="w-5 h-5" />
                <span className="text-sm font-medium">Realized Volatility (Annualized)</span>
            </div>
            <div className="flex items-end gap-3">
                <span className="text-4xl font-bold text-white">{volatilityPct}%</span>
                <span className={`text-sm font-medium mb-1 ${colorClass}`}>{label}</span>
            </div>
            <p className="text-xs text-zinc-500 mt-4">
                Based on daily returns of {ticker} over the selected period.
            </p>
        </div>
    );
};

export default VolatilityCard;
