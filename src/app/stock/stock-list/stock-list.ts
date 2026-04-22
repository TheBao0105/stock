import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Stock } from '../../model/stock';
import { StockService } from '../../services/stock';
import { MatDialog } from '@angular/material/dialog';
import { StockDetail } from '../../stock-detail/stock-detail';
import { StockEditComponent } from '../../stock-edit/stock-edit';
import { MatDialogModule } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-stock-list',
  standalone: true,
  imports: [CommonModule, MatDialogModule, FormsModule],
  templateUrl: './stock-list.html',
  styleUrl: './stock-list.css',
})
export class StockList implements OnInit {
  public stocks: Stock[] = [];
  searchText: string = '';
  filteredList: Stock[] = [];

  constructor(
    private stockService: StockService,
    private dialog: MatDialog
  ) { }

  ngOnInit() {
    this.loadStocks();
  }

  // LOAD DATA
  loadStocks() {
    this.stockService.getStocks().subscribe(data => {
      this.stocks = data;
      this.filteredList = data;
    });
  }

  //  CREATE

  // UPDATE
  editStock(stock: Stock) {
    const dialogRef = this.dialog.open(StockEditComponent, {
      width: '400px',
      data: { ...stock }
    });

    dialogRef.afterClosed().subscribe((result: Stock | undefined) => {
      if (!result) return;

      this.stockService.updateStock(result).subscribe(success => {
        if (success) {
          alert(' Sửa thành công!');
          this.loadStocks();
        }
      });
    });
  }
  // DELETE
  deleteStock(stock: Stock) {
    if (confirm('Bạn có chắc muốn xóa không?')) {
      this.stockService.deleteStock(stock.code).subscribe(() => {
        this.loadStocks();
      });
    }
  }

  // FAVORITE
  toggleFavorite(stock: Stock): void {
    this.stockService.toggleFavorite(stock).subscribe(success => {
      if (!success) {
        alert('Không tìm thấy stock!');
      }
    });
  }

  onSearch() {
    this.filteredList = this.stocks.filter(s =>
      s.name.toLowerCase().includes(this.searchText.toLowerCase()) || s.code.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  // DETAIL
  viewDetail(stock: Stock) {
    this.dialog.open(StockDetail, {
      width: '400px',
      data: stock
    });

  }
}