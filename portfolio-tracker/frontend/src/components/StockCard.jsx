const StockCard = ({ stock, onRemove }) => {
  const changeClass = stock.changePercent >= 0 ? 'positive' : 'negative';
  const totalValue = (stock.currentPrice * stock.quantity).toFixed(2);

  return (
    <div className="stock-card">
      <div className="stock-info">
        <h4>{stock.symbol} {stock.companyName ? `- ${stock.companyName}` : ''}</h4>
        <span>{stock.quantity} shares @ avg buy price ${stock.buyPrice}</span>
      </div>
      <div className="stock-price">
        <p>${stock.currentPrice} <span className={changeClass}>({stock.changePercent}%)</span></p>
        <span>Value: ${totalValue}</span>
      </div>
      <button className="remove-btn" onClick={() => onRemove(stock._id)}>Remove</button>
    </div>
  );
};

export default StockCard;
