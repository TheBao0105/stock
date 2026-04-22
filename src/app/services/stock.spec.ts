import { TestBed } from '@angular/core/testing';
import { Injectable } from '@angular/core';
import { Stock } from '../model/stock';
@Injectable({
  providedIn: 'root'
})
export class StockService {
  constructor() { }
}
describe('Stock', () => {
  let service: StockService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StockService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
