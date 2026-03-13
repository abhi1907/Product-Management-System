import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class ApiService {

    private baseUrl = "http://localhost:5000/api";

    constructor(private http: HttpClient) { }

    private getHeaders() {

        const token = localStorage.getItem("token");

        return {
            headers: new HttpHeaders({
                Authorization: `Bearer ${token}`
            })
        };

    }

    // AUTH

    login(data: any) {
        return this.http.post(`${this.baseUrl}/users/login`, data);
    }

    register(data: any) {
        return this.http.post(`${this.baseUrl}/users/register`, data);
    }

    // PRODUCTS

    getProducts(page: number = 1, limit: number = 5) {

        return this.http.get(
            `${this.baseUrl}/products?page=${page}&limit=${limit}`,
            this.getHeaders()

        );

    }
    createProduct(data: any) {
        return this.http.post(`${this.baseUrl}/products`, data, this.getHeaders());
    }

    updateProduct(id: any, data: any) {
        return this.http.put(`${this.baseUrl}/products/${id}`, data, this.getHeaders());
    }

    deleteProduct(id: any) {
        return this.http.delete(`${this.baseUrl}/products/${id}`, this.getHeaders());
    }

    // ORDERS

    getOrders(page: number = 1, limit: number = 5) {
        return this.http.get(
            `${this.baseUrl}/orders?page=${page}&limit=${limit}`,
            this.getHeaders()
        )
    }

    getOrderById(id: any) {
        return this.http.get(`${this.baseUrl}/orders/${id}`, this.getHeaders());
    }

    createOrder(data: any) {
        return this.http.post(`${this.baseUrl}/orders`, data, this.getHeaders());
    }

    updateOrder(id: any, data: any) {
        return this.http.put(`${this.baseUrl}/orders/${id}`, data, this.getHeaders());
    }

    deleteOrder(id: any) {
        return this.http.delete(`${this.baseUrl}/orders/${id}`, this.getHeaders());
    }

    getWeather() {
        return this.http.get(
            "https://api.openweathermap.org/data/2.5/weather?q=London&appid=979bd4db5fd018854151baf024951d5f&units=metric"
        )
    }

}