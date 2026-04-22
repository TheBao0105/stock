import { Injectable } from '@angular/core';
import { Stock } from '../model/stock';
import { Observable, of, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StockService {
  private stocks: Stock[] = [];

  constructor() {
    this.stocks = [
      new Stock('Test Stock Company', 'TSC', 85, 80, 'NASDAQ'),
      new Stock('Second Stock Company', 'SSC', 10, 20, 'NSE'),
      new Stock('Last Stock Company', 'LSC', 876, 765, 'NYSE')
    ];
  }

  //  READ
  getStocks(): Observable<Stock[]> {
    return of(this.stocks);
  }

  //  CREATE
  createStock(stock: Stock): Observable<any> {
    const foundStock = this.stocks.find(s => s.code === stock.code);

    if (foundStock) {
      return throwError(() => new Error('Stock with code ' + stock.code + ' already exists'));
    }

    this.stocks.push(stock);
    return of({ msg: 'Stock with code ' + stock.code + ' successfully created' });
  }
  //  UPDATE
  updateStock(updated: Stock): Observable<boolean> {
    const index = this.stocks.findIndex(s => s.code === updated.code);
    if (index === -1) return of(false);

    this.stocks[index] = updated;
    return of(true);
  }

  // DELETE
  deleteStock(code: string): Observable<boolean> {
    const before = this.stocks.length;
    this.stocks = this.stocks.filter(s => s.code !== code);
    return of(this.stocks.length < before);
  }
  //  SEARCH
  searchStocks(keyword: string): Observable<Stock[]> {
    const result = this.stocks.filter(s =>
      s.name.toLowerCase().includes(keyword.toLowerCase()) || s.code.toLowerCase().includes(keyword.toLowerCase())
    );
    return of(result);
  }

  //  TOGGLE FAVORITE
  toggleFavorite(stock: Stock): Observable<Stock | null> {
    const found = this.stocks.find(s => s.code === stock.code);
    if (!found) return of(null);

    found.favorite = !found.favorite;
    return of(found);
  }
}