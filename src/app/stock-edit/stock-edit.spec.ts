import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockEditComponent } from './stock-edit';

describe('StockEdit', () => {
  let component: StockEditComponent;
  let fixture: ComponentFixture<StockEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockEditComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(StockEditComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
