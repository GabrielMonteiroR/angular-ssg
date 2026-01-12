import { Component, inject } from '@angular/core';
import { ProductDetailComponent } from "../product-detail.component/product-detail.component";
import { ProductsService } from '../../services/products.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-product-list.component',
  imports: [ProductDetailComponent, AsyncPipe],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
  productsService = inject(ProductsService);

  products = this.productsService.getProducts();


}
