import { EncapsulationResult } from '../logic/encapsulationCalculations';

interface ResultsPanelProps {
    result: EncapsulationResult;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="card" style={{ background: 'var(--color-accent)', color: 'white' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--space-2)' }}>
                    Estimated Encapsulation Cost
                </p>
                <p style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                    {formatCurrency(result.totalLow)} – {formatCurrency(result.totalHigh)}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>
                    {result.encapsulationLabel} • ${result.costPerSqFtLow}–${result.costPerSqFtHigh}/sq ft
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginTop: 'var(--space-2)' }}>
                    Typical Installation: {result.installDays} days
                </p>
                <p style={{ fontSize: '0.75rem', opacity: 0.8, marginTop: 'var(--space-2)' }}>
                    {result.severityNote}
                </p>
            </div>
        </div>
    );
}
