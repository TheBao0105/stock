import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { Stock } from '../model/stock';

@Component({
  selector: 'app-stock-detail',
  standalone: true,
  imports: [CommonModule, MatDialogModule],
  template: `
    <h2>Stock Detail</h2>
    <p>Name: {{data.name}}</p>
    <p>Code: {{data.code}}</p>
    <p>Price: {{data.price}}</p>
  `
})
export class StockDetail {
  constructor(@Inject(MAT_DIALOG_DATA) public data: Stock) { }
}