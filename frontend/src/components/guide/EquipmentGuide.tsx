import { EQUIPMENT_DESCRIPTIONS } from '../../learning/ohmsLawGuideData';

export function EquipmentGuide() {
  return (
    <div className="guide-section">
      <h3>Laboratory Equipment</h3>
      <div className="equipment-grid">
        {EQUIPMENT_DESCRIPTIONS.map((item) => (
          <div key={item.id} className="equipment-card">
            <div className="equipment-card-header">
              <strong>{item.name}</strong>
              <span className="equipment-symbol">{item.symbol}</span>
            </div>
            <span className="equipment-connection">{item.connectionType}</span>
            <p>{item.purpose}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
