import { Component, input } from '@angular/core';
import { ProductDetailComponent } from "../product-detail.component/product-detail.component";
import { Product } from '../../interfaces/Product';

@Component({
  selector: 'app-product-list',
  imports: [ProductDetailComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
  products = input<Product[] | null>(null);


}
