import { ChangeDetectorRef, Component } from '@angular/core';
import { Card } from "../card/card";
import { ApiService } from '../api-service';

@Component({
  selector: 'app-products',
  imports: [Card],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  data: any[] = [];

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.api.getAllProducts().subscribe((res: any) => {
      this.data = res;
      this.cdr.detectChanges();
    });
  }




  // data: any[] = [
  //   {
  //     id: 1,
  //     title: 'JBL Charge 5',
  //     description: 'Powerful bass and clear sound',
  //     price: 15999,
  //     image: 'https://mm.jbl.com/dw/image/v2/AAUJ_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw35608d66/JBL_CHARGE5_HERO_GREEN_0025_x2.png?sw=537&sfrm=png',
  //   },
  //    {
  //     id: 2,
  //     title: 'CMF Watch Pro 2',
  //     description: 'Advanced smartwatch with health tracking',
  //     price: 5999,
  //     image: 'https://rukmini1.flixcart.com/image/1500/1500/xif0q/smartwatch/y/q/h/-enriched-transparent-original-imah2gmfunhhascz.png?q=70',
  //   },
  //    {
  //     id: 3,
  //     title: 'Oneplus Nord Buds 3',
  //     description: 'Wireless earbuds with immersive sound',
  //     price: 3999,
  //     image: 'https://m.media-amazon.com/images/I/61Lm9GFu8ML.jpg',
  //   },
  //    {
  //     id: 4,
  //     title: 'Lenovo LOQ Laptop',
  //     description: 'High-performance laptop for work and play',
  //     price: 85000,
  //     image: 'https://media-ik.croma.com/Croma%20Assets/Gaming/Laptop/Images/318868_0_HZ7AKItuO.png?updatedAt=1766429853199',
  //   },
  // ];
}
