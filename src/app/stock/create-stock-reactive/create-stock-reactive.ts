import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Stock } from '../../model/stock';
import { StockService } from '../../services/stock';

@Component({
  selector: 'app-create-stock-reactive',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './create-stock-reactive.html'
})
export class CreateStockReactive {
  private stock: Stock;
  public stockForm!: FormGroup;
  get name() { return this.stockForm.get('name') as FormControl; }
  get code() { return this.stockForm.get('code') as FormControl; }
  get price() { return this.stockForm.get('price') as FormControl; }

  constructor(private fb: FormBuilder, private stockService: StockService) {
    this.createForm();
    this.stock = new Stock('', '', 0, 0, 'NYSE');
  }

  createForm() {
    this.stockForm = this.fb.group({
      name: [null, Validators.required],
      code: [null, [Validators.required, Validators.minLength(2)]],
      price: [0, [Validators.required, Validators.min(0)]],
      previousPrice: [0, [Validators.required, Validators.min(0)]],
      exchange: ['NASDAQ', Validators.required],
      confirm: [false, Validators.requiredTrue],
      favorite: [false]

    });
  }
  /* loadStockFromServer() {
    this.stock = new Stock('Test ' + counter++, 'TST', 20, 10, 'NYSE');
    let stockFormModel: any = Object.assign({}, this.stock);
    delete stockFormModel.previousPrice;
    delete stockFormModel.favorite;
    this.stockForm.setValue(stockFormModel);
  }

  patchStockForm() {
    this.stock = new Stock(`Test ${counter++}`, 'TST', 20, 10, 'NYSE');
    this.stockForm.patchValue(this.stock);
  }

  resetForm() {
    this.stockForm.reset();
  } */

  onSubmit() {
    if (this.stockForm.invalid) return;

    const formValue = this.stockForm.value;

    this.stock = new Stock(
      formValue.name,
      formValue.code,
      formValue.price,
      formValue.previousPrice,
      formValue.exchange
    );

    this.stock.favorite = formValue.favorite;
    this.stockService.createStock(this.stock).subscribe(created => {
      if (created) {
        alert('Stock created successfully!');
      }
      console.log(this.stock);
    });
  }
}