import { ChangeDetectorRef, Component } from '@angular/core';

import { ApiService } from '../api-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-p1',
  imports: [],
  templateUrl: './p1.html',
  styleUrl: './p1.css',
})
export class P1 {
  product: any;
  id: any;

  constructor(private api: ApiService, private cdr: ChangeDetectorRef, private ar: ActivatedRoute) { }

  ngOnInit() {
    this.id = this.ar.snapshot.params['id'];
    this.api.getSingleProduct(this.id).subscribe((res: any) => {
      this.product = res;
      this.cdr.detectChanges();
    })
  }
}