
import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Apiservice } from '../../apiservice';
import { CommonModule } from '@angular/common';
import { Product } from '../product/product';

@Component({
  selector: 'app-singleview-list',
  standalone: true,
  imports: [CommonModule],   // required for *ngIf
  templateUrl: './singleview-list.html',
  styleUrls: ['./singleview-list.css'],
})
export class Singleview {
//declare an array
singleproduct:any;
//create constructor and object of api service object
constructor(private route:ActivatedRoute,private apiservice:Apiservice,private cdr:ChangeDetectorRef){}
//pageload
ngOnInit()
{
  //parameter mapping
  const
  productid=this.route.snapshot.paramMap.get('id');
  if(productid)
  {
    this.apiservice.getSingleProduct(productid).subscribe((data)=>{
      this.singleproduct=data;
      this.cdr.detectChanges();
    }
    );
}
}
}
