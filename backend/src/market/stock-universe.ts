import { StockInfo } from "./quote.types";

export interface StockSeed extends StockInfo {
  price: number;
}

const SEEDS: StockSeed[] = [
  ["RELIANCE", "Reliance Industries", 1425.6],
  ["TCS", "Tata Consultancy Services", 3467.8],
  ["HDFCBANK", "HDFC Bank", 1892.25],
  ["INFY", "Infosys", 1523.1],
  ["ICICIBANK", "ICICI Bank", 1305.75],
  ["SBIN", "State Bank of India", 812.4],
  ["BHARTIARTL", "Bharti Airtel", 1732.2],
  ["ITC", "ITC Limited", 412.15],
  ["KOTAKBANK", "Kotak Mahindra Bank", 2028.7],
  ["LT", "Larsen & Toubro", 3650.0],
  ["HINDUNILVR", "Hindustan Unilever", 2450.5],
  ["AXISBANK", "Axis Bank", 1150.3],
  ["BAJFINANCE", "Bajaj Finance", 7210.0],
  ["ASIANPAINT", "Asian Paints", 2905.45],
  ["MARUTI", "Maruti Suzuki", 12500.0],
  ["SUNPHARMA", "Sun Pharmaceutical", 1780.6],
  ["TITAN", "Titan Company", 3402.1],
  ["WIPRO", "Wipro", 290.35],
  ["ULTRACEMCO", "UltraTech Cement", 11820.0],
  ["NESTLEIND", "Nestle India", 2401.2],
  ["HCLTECH", "HCL Technologies", 1650.4],
  ["TATAMOTORS", "Tata Motors", 720.15],
  ["POWERGRID", "Power Grid Corporation", 310.8],
  ["NTPC", "NTPC Limited", 350.25],
  ["ONGC", "Oil & Natural Gas Corp", 245.6],
  ["ADANIENT", "Adani Enterprises", 2450.0],
  ["JSWSTEEL", "JSW Steel", 1020.55],
  ["TATASTEEL", "Tata Steel", 160.4],
  ["TECHM", "Tech Mahindra", 1520.9],
  ["COALINDIA", "Coal India", 390.7],
  ["BAJAJFINSV", "Bajaj Finserv", 1620.4],
  ["BAJAJ-AUTO", "Bajaj Auto", 8905.0],
  ["HEROMOTOCO", "Hero MotoCorp", 4310.25],
  ["EICHERMOT", "Eicher Motors", 4820.6],
  ["M&M", "Mahindra & Mahindra", 2950.15],
  ["DRREDDY", "Dr. Reddy's Laboratories", 1252.3],
  ["CIPLA", "Cipla", 1480.75],
  ["DIVISLAB", "Divi's Laboratories", 5910.0],
  ["APOLLOHOSP", "Apollo Hospitals", 6905.5],
  ["BRITANNIA", "Britannia Industries", 5402.8],
  ["TATACONSUM", "Tata Consumer Products", 1082.35],
  ["GRASIM", "Grasim Industries", 2651.9],
  ["HINDALCO", "Hindalco Industries", 640.45],
  ["ADANIPORTS", "Adani Ports & SEZ", 1381.2],
  ["INDUSINDBK", "IndusInd Bank", 980.6],
  ["SBILIFE", "SBI Life Insurance", 1720.05],
  ["HDFCLIFE", "HDFC Life Insurance", 720.4],
  ["BPCL", "Bharat Petroleum", 310.55],
  ["SHRIRAMFIN", "Shriram Finance", 620.3],
  ["TRENT", "Trent", 5205.0],
].map(([symbol, name, price]) => ({ symbol, name, price }) as StockSeed);

export function buildUniverse(count: number): StockSeed[] {
  const universe = SEEDS.slice(0, count);

  for (let i = universe.length + 1; universe.length < count; i++) {
    universe.push({
      symbol: `STOCK${i}`,
      name: `Simulated Stock ${i}`,
      price: Math.round((50 + Math.random() * 4950) * 20) / 20,
    });
  }
  return universe;
}
