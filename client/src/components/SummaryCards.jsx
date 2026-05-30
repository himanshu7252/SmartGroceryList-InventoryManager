const SummaryCards = ({ summary }) => {
  const cards = [
    { label: 'Total Items', value: summary?.totalItems ?? 0 },
    { label: 'Total Quantity', value: summary?.totalQuantity ?? 0 },
    { label: 'Low Stock Items', value: summary?.lowStockCount ?? 0 },
    { label: 'Expiry Soon', value: summary?.expirySoonCount ?? 0 }
  ];

  return (
    <section className="summary-grid">
      {cards.map((card) => (
        <article className="summary-card" key={card.label}>
          <span className="summary-label">{card.label}</span>
          <strong className="summary-value">{card.value}</strong>
        </article>
      ))}
    </section>
  );
};

export default SummaryCards;