import { Component, inject } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { ProductListComponent } from "../../components/product-list.component/product-list.component";
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-home.page',
  imports: [ProductListComponent, AsyncPipe, CommonModule, ProductListComponent],
  templateUrl: './home.page.html',
  styleUrl: './home.page.css',
})
export class HomePage {

  productService = inject(ProductsService);

  productsList$ = this.productService.getProducts();
}
