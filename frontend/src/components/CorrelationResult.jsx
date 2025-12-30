import { GitMerge } from 'lucide-react';

const CorrelationResult = ({ data }) => {
    if (!data) return null;

    const { ticker_a, ticker_b, correlation } = data;
    const correlationVal = parseFloat(correlation).toFixed(2);

    let explanation = "";
    if (correlation > 0.7) explanation = "Strong positive correlation. These assets tend to move together.";
    else if (correlation > 0.3) explanation = "Moderate positive correlation.";
    else if (correlation > -0.3) explanation = "Little to no correlation.";
    else if (correlation > -0.7) explanation = "Moderate negative correlation.";
    else explanation = "Strong negative correlation. These assets tend to move in opposite directions.";

    return (
        <div className="bg-surface p-6 rounded-xl border border-white/5">
            <div className="flex items-center gap-2 mb-2 text-secondary">
                <GitMerge className="w-5 h-5" />
                <span className="text-sm font-medium">Correlation</span>
            </div>
            <div className="flex items-end gap-3">
                <span className="text-4xl font-bold text-white">{correlationVal}</span>
                <span className="text-sm font-medium text-secondary mb-1">
                    {ticker_a} vs {ticker_b}
                </span>
            </div>
            <p className="text-xs text-zinc-500 mt-4">
                {explanation}
            </p>
        </div>
    );
};

export default CorrelationResult;
