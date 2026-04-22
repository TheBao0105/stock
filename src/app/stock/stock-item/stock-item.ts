import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Stock } from '../../model/stock';

@Component({
  selector: 'app-stock-item',
  standalone: true,
  templateUrl: './stock-item.html',
  styleUrls: ['./stock-item.css'],
})
export class StockItem {
  @Input() stock!: Stock;
  @Output() toggleFavorite = new EventEmitter<Stock>();

  get positiveChange(): boolean {
    return this.stock.price >= this.stock.previousPrice;
  }

  onToggleFavorite() {
    this.toggleFavorite.emit(this.stock);
  }
}