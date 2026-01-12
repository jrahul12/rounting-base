import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ITodo } from '../model/todos';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  BASE_URL:string=environment.BASE_URL
  POST_URL:string=`${this.BASE_URL}/todos`
  constructor(private _httpClient:HttpClient) { }
  fetchTodo():Observable<ITodo[]>{
    return this._httpClient.get<ITodo[]>(this.POST_URL)
  }
}
