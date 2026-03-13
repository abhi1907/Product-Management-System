import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {

  products: any[] = [];

  product = {
    name: "",
    price: 0,
    description: ""
  };

  editingProductId: any = null;

  weather: any = null;
  loading = false;

  // pagination
  page = 1;
  limit = 5;
  totalPages = 1;

  constructor(private api: ApiService, private cd: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.getProducts();
    this.getWeather();
  }

  // GET PRODUCTS
  getProducts() {

    this.loading = true;

    this.api.getProducts(this.page, this.limit).subscribe({

      next: (res: any) => {

        this.products = [...res.products];   // new reference
        this.totalPages = res.totalPages;

        this.loading = false;

        // force UI update
        this.cd.detectChanges();

      },

      error: (err) => {
        console.error("Error loading products", err);
        this.loading = false;
      }

    });

  }
  // PAGINATION
  nextPage() {
    if (this.page < this.totalPages) {
      this.page++;
      this.getProducts();
    }
  }

  prevPage() {
    if (this.page > 1) {
      this.page--;
      this.getProducts();
    }
  }

  // CREATE OR UPDATE
  createProduct() {

    const name = this.product.name ? this.product.name.trim() : ""
    const description = this.product.description ? this.product.description.trim() : ""
    const price = Number(this.product.price)

    if (name === "" || description === "" || isNaN(price) || price <= 0) {
      alert("Please enter product details")
      return
    }

    const data = { name, price, description }

    // UPDATE
    if (this.editingProductId) {

      this.api.updateProduct(this.editingProductId, data).subscribe((updated: any) => {

        const index = this.products.findIndex(p => p._id === this.editingProductId)

        if (index !== -1) {
          this.products[index] = updated
          this.products = [...this.products]
        }

        this.resetForm()
        this.cd.detectChanges()

      })

    }

    // CREATE
    else {

      this.api.createProduct(data).subscribe((created: any) => {

        this.products = [created, ...this.products]

        if (this.products.length > this.limit) {
          this.totalPages = Math.ceil((this.products.length) / this.limit)
        }

        this.resetForm()
        this.cd.detectChanges()

      })

    }

  }

  // EDIT
  editProduct(product: any) {

    this.product = {
      name: product.name,
      price: product.price,
      description: product.description
    };

    this.editingProductId = product._id;

  }

  // DELETE
  deleteProduct(id: any) {

    if (!confirm("Delete this product?")) return;

    // optimistic UI update
    const oldProducts = [...this.products];

    this.products = this.products.filter(p => p._id !== id);

    this.api.deleteProduct(id).subscribe({

      error: () => {
        alert("Delete failed. Reloading products.");
        this.products = oldProducts;
        this.getProducts();
      }

    });

  }

  // trackBy for performance
  trackById(index: number, product: any) {
    return product._id;
  }

  // RESET FORM
  resetForm() {

    this.product = {
      name: "",
      price: 0,
      description: ""
    };

    this.editingProductId = null;

  }
  // WEATHER API
  getWeather() {

    this.api.getWeather().subscribe({

      next: (res: any) => {

        this.weather = res;

        // force Angular UI refresh
        this.cd.detectChanges();

      },

      error: (err) => {
        console.error("Weather API error", err);
      }

    });

  }
  logout() {
    localStorage.removeItem("token");
    location.href = "/";
  }

}