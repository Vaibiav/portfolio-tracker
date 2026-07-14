const axios = require('axios');
const Stock = require('../models/Stock');

const fetchQuote = async (symbol) => {
  try {
    const response = await axios.get('https://www.alphavantage.co/query', {
      params: {
        function: 'GLOBAL_QUOTE',
        symbol,
        apikey: process.env.ALPHA_VANTAGE_API_KEY
      }
    });

    const quote = response.data['Global Quote'];
    if (!quote || !quote['05. price']) return null;

    return {
      currentPrice: parseFloat(quote['05. price']),
      changePercent: parseFloat(quote['10. change percent'])
    };
  } catch (error) {
    return null;
  }
};

exports.addStock = async (req, res) => {
  try {
    const { symbol, companyName, quantity, buyPrice } = req.body;

    const stock = await Stock.create({
      user: req.userId,
      symbol,
      companyName,
      quantity,
      buyPrice
    });

    res.status(201).json(stock);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.removeStock = async (req, res) => {
  try {
    const stock = await Stock.findOne({ _id: req.params.id, user: req.userId });
    if (!stock) {
      return res.status(404).json({ message: 'Stock not found' });
    }

    await stock.deleteOne();
    res.json({ message: 'Stock removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPortfolio = async (req, res) => {
  try {
    const stocks = await Stock.find({ user: req.userId }).sort({ createdAt: -1 });

    const portfolioWithQuotes = await Promise.all(
      stocks.map(async (stock) => {
        const quote = await fetchQuote(stock.symbol);
        return {
          _id: stock._id,
          symbol: stock.symbol,
          companyName: stock.companyName,
          quantity: stock.quantity,
          buyPrice: stock.buyPrice,
          currentPrice: quote ? quote.currentPrice : stock.buyPrice,
          changePercent: quote ? quote.changePercent : 0
        };
      })
    );

    res.json(portfolioWithQuotes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDashboard = async (req, res) => {
  try {
    const stocks = await Stock.find({ user: req.userId });

    let totalInvestment = 0;
    let currentValue = 0;
    const allocation = [];

    for (const stock of stocks) {
      const quote = await fetchQuote(stock.symbol);
      const price = quote ? quote.currentPrice : stock.buyPrice;

      const invested = stock.buyPrice * stock.quantity;
      const currentWorth = price * stock.quantity;

      totalInvestment += invested;
      currentValue += currentWorth;

      allocation.push({ symbol: stock.symbol, value: currentWorth });
    }

    const profitLoss = currentValue - totalInvestment;
    const profitLossPercent = totalInvestment > 0 ? (profitLoss / totalInvestment) * 100 : 0;

    res.json({
      totalInvestment: totalInvestment.toFixed(2),
      currentValue: currentValue.toFixed(2),
      profitLoss: profitLoss.toFixed(2),
      profitLossPercent: profitLossPercent.toFixed(2),
      allocation
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
