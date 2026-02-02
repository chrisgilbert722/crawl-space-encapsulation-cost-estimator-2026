import { EncapsulationInput } from '../logic/encapsulationCalculations';

interface InputCardProps {
    values: EncapsulationInput;
    onChange: (values: EncapsulationInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="crawlSpaceSqFt">Crawl Space Size (sq ft)</label>
                    <input
                        type="number"
                        id="crawlSpaceSqFt"
                        min="100"
                        max="5000"
                        value={values.crawlSpaceSqFt}
                        onChange={(e) => onChange({ ...values, crawlSpaceSqFt: Number(e.target.value) })}
                    />
                </div>
                <div>
                    <label htmlFor="encapsulationLevel">Encapsulation Level</label>
                    <select
                        id="encapsulationLevel"
                        value={values.encapsulationLevel}
                        onChange={(e) => onChange({ ...values, encapsulationLevel: e.target.value as EncapsulationInput['encapsulationLevel'] })}
                    >
                        <option value="basic">Basic Vapor Barrier</option>
                        <option value="full">Full Encapsulation</option>
                        <option value="full-dehumidifier">Encapsulation + Dehumidifier</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="severity">Moisture Issue Severity</label>
                    <select
                        id="severity"
                        value={values.severity}
                        onChange={(e) => onChange({ ...values, severity: e.target.value as EncapsulationInput['severity'] })}
                    >
                        <option value="minor">Minor Humidity</option>
                        <option value="standing">Standing Moisture</option>
                        <option value="mold">Active Mold Present</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="height">Crawl Space Height</label>
                    <select
                        id="height"
                        value={values.height}
                        onChange={(e) => onChange({ ...values, height: e.target.value as EncapsulationInput['height'] })}
                    >
                        <option value="low">Low Clearance (&lt;2 ft)</option>
                        <option value="standard">Standard (2-4 ft)</option>
                        <option value="tall">Tall (&gt;4 ft)</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="insulation">Insulation Type</label>
                    <select
                        id="insulation"
                        value={values.insulation}
                        onChange={(e) => onChange({ ...values, insulation: e.target.value as EncapsulationInput['insulation'] })}
                    >
                        <option value="none">None</option>
                        <option value="foam-board">Foam Board</option>
                        <option value="spray-foam">Spray Foam</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="accessibility">Access Difficulty</label>
                    <select
                        id="accessibility"
                        value={values.accessibility}
                        onChange={(e) => onChange({ ...values, accessibility: e.target.value as EncapsulationInput['accessibility'] })}
                    >
                        <option value="easy">Easy Access</option>
                        <option value="moderate">Moderate Access</option>
                        <option value="difficult">Difficult Access</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
