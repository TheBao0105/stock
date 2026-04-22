import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// import component con
import { CreateStock } from './stock/create-stock/create-stock';
import { CreateStockReactive } from './stock/create-stock-reactive/create-stock-reactive';
import { StockList } from './stock/stock-list/stock-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    CreateStock,
    CreateStockReactive,
    StockList
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'Stock Market App';
}
