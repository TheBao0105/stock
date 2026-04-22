import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { Stock } from '../model/stock';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-stock-edit',
  standalone: true,
  imports: [MatDialogModule, FormsModule],
  templateUrl: './stock-edit.html',
  styleUrls: ['./stock-edit.css'],
})
export class StockEditComponent {

  stock: Stock;

  constructor(
    private dialogRef: MatDialogRef<StockEditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Stock | null
  ) {
    if (data) {
      this.stock = new Stock(
        data.name,
        data.code,
        data.price,
        data.previousPrice,
        data.exchange,
      );
    } else {
      this.stock = new Stock('', '', 0, 0, '');
    }
  }

  save() {
    this.dialogRef.close(this.stock); // trả dữ liệu đã sửa
  }

  close() {
    this.dialogRef.close();
  }
}