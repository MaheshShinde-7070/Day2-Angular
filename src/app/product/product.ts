import { Component } from '@angular/core';
import { NgFor,NgIf } from '@angular/common'
import { CapitalizePipe } from '../capitalize-pipe';
@Component({
  selector: 'app-product',
  imports: [NgFor,NgIf,CapitalizePipe],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products = [
    'laptop',
    'mobile',
    'keyboard',
    'mouse',
    'monitor'
  ];
  showProducts = true;
}
