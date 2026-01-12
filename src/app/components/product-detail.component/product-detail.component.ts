import { Component, input, output, EventEmitter } from '@angular/core';
import { Product } from '../../interfaces/Product';
import { Validator } from '@angular/forms';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css',
})
export class ProductDetailComponent {

  product = input.required<Product>();
  selectedProductId = output<number>();

  onSelectProduct() {
    this.selectedProductId.emit(this.product()!.id);
  }
}
