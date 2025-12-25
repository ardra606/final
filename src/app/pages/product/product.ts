import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Apiservice } from '../../apiservice';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, RouterLink],   
  templateUrl: './product.html',
  styleUrls: ['./product.css'] 
})
export class Product implements OnInit {

  product: any[] = [];

  constructor(private apiService: Apiservice) {}

  ngOnInit(): void {
    this.apiService.getProducts().subscribe((data: any) => {
      this.product = data;
      console.log(this.product);
    });
  }
}