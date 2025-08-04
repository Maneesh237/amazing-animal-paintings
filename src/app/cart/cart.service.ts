import { HttpClient } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment.development';
import { Product } from '../models/product';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  apiUrl:string = environment.apiUrl + "/cart";
  checkoutUrl:string = environment.apiUrl + "/checkout";
  cartItems:Product[]=[]
  constructor(private http:HttpClient) { }

  getCart():Observable<Product[]>{
    return this.http.get<Product[]>(this.apiUrl);
  }

  addToCart(product:Product):Observable<Product []>{
    return this.http.post<Product []>(this.apiUrl,product);
  }

  clearCart():Observable<void>{
    return this.http.delete<void>(this.apiUrl);
  }

  checkout(products:Product[]):Observable<void>{
    return this.http.post<void>(this.checkoutUrl,products)
  }
}
