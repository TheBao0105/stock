import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule, JsonPipe } from '@angular/common';
import { Stock } from '../../model/stock';
import { StockService } from '../../services/stock';
@Component({
  selector: 'app-create-stock',
  imports: [FormsModule, CommonModule, JsonPipe],
  templateUrl: './create-stock.html',
  styleUrls: ['./create-stock.css']
})
export class CreateStock {

  public stock: Stock;
  public confirmed = false;
  public exchanges = ['NYSE', 'NASDAQ', 'OTHER'];
  public message: string = '';
  constructor(private stockService: StockService) {
    this.stock = new Stock('', '', 0, 0, 'NASDAQ');
  }

  // setStockPrice(price: number) {
  //   this.stock.price = price;
  //   this.stock.previousPrice = price;
  // }

  createStock(stockForm: NgForm) {
    if (stockForm.valid) {
      let created = this.stockService.createStock(this.stock);
      if (created) {
        this.message = 'Successfully created stock with stock code: '
          + this.stock.code;
        this.stock = new Stock('', '', 0, 0, 'NASDAQ');
      } else {
        this.message = 'Stock with stock code: ' + this.stock.code
          + ' already exists';
      }
    } else {
      console.error('Stock form is in an invalid state');
    }
  }
}