import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './orders.html',
  styleUrls: ['./orders.css']
})
export class Orders implements OnInit {

  orders: any[] = []

  order = {
    userId: "",
    productIds: "",
    totalAmount: 0
  }

  editingOrderId: any = null
  searchOrderId: string = ""

  constructor(
    private api: ApiService,
    private router: Router,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadOrders()
  }

  loadOrders(){

    this.api.getOrders().subscribe((res:any)=>{

      this.orders = [...res]
      this.cd.detectChanges()

    })

  }

  goDashboard(){
    this.router.navigate(['/dashboard'])
  }

  createOrder(){

    if(!this.order.userId || !this.order.productIds || this.order.totalAmount <=0){
      alert("Please enter order details")
      return
    }

    const data = {
      userId: this.order.userId,
      productIds: [this.order.productIds],
      totalAmount: this.order.totalAmount
    }

    if(this.editingOrderId){

      this.api.updateOrder(this.editingOrderId,data)
      .subscribe((updated:any)=>{

        const index = this.orders.findIndex(o => o._id === this.editingOrderId)

        if(index !== -1){
          this.orders[index] = updated
          this.orders = [...this.orders]
        }

        this.resetForm()
        this.cd.detectChanges()

      })

    }else{

      this.api.createOrder(data)
      .subscribe((created:any)=>{

        this.orders = [created, ...this.orders]

        this.resetForm()
        this.cd.detectChanges()

      })

    }

  }

  editOrder(order:any){

    this.order={
      userId: order.userId,
      productIds: order.productIds[0],
      totalAmount: order.totalAmount
    }

    this.editingOrderId = order._id

  }

  deleteOrder(id:any){

    if(!confirm("Delete this order?")) return

    this.api.deleteOrder(id).subscribe(()=>{

      this.orders = this.orders.filter(o => o._id !== id)
      this.cd.detectChanges()

    })

  }

  searchOrder(){

    if(!this.searchOrderId){
      alert("Please enter order ID")
      return
    }

    this.api.getOrderById(this.searchOrderId).subscribe({

      next:(res:any)=>{
        this.orders = [res]
        this.cd.detectChanges()
      },

      error:()=>{
        alert("Order not found")
      }

    })

  }

  resetForm(){

    this.order={
      userId:"",
      productIds:"",
      totalAmount:0
    }

    this.editingOrderId=null

  }

}