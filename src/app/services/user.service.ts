import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IUser } from '../model/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  BASE_URL:string=environment.BASE_URL
  POST_URL:string=`${this.BASE_URL}/users`
  constructor(private _httpClient:HttpClient) { }
  fetchPost():Observable<IUser[]>{
    return this._httpClient.get<IUser[]>(this.POST_URL)
  }
}
