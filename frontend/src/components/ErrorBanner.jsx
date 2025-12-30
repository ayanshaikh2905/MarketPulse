import { AlertCircle } from 'lucide-react';

const ErrorBanner = ({ message }) => {
    if (!message) return null;

    return (
        <div className="bg-red-900/20 border border-red-500/50 text-red-200 px-4 py-3 rounded flex items-center gap-2 mb-6">
            <AlertCircle className="w-5 h-5" />
            <span>{message}</span>
        </div>
    );
};

export default ErrorBanner;
