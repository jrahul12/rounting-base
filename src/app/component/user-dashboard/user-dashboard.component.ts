import { Component, OnInit } from '@angular/core';
import { IUser } from 'src/app/model/user';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {

  userData:IUser[]=[]
  constructor(private _userService:UserService) { }

  ngOnInit(): void {
    this._userService.fetchPost().subscribe({
      next:data=>{
        this.userData=data
      },
      error:err=>{
        console.log(err);
        
      }
    })
  }

}
