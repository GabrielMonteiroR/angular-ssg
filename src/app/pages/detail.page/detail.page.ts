import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { AsyncPipe } from '@angular/common';
import { ProductDetailComponent } from '../../components/product-detail.component/product-detail.component';

@Component({
  selector: 'app-detail.page',
  imports: [AsyncPipe, ProductDetailComponent],
  templateUrl: './detail.page.html',
  styleUrl: './detail.page.css',
})
export class DetailPage {

  productsService = inject(ProductsService);
  route = inject(ActivatedRoute);

  id = this.route.snapshot.paramMap.get('id')

  product$ =  this.productsService.getProductById(Number(this.id));

}
