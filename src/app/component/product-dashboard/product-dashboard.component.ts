import { Component, OnInit } from '@angular/core';
import { ITodo } from 'src/app/model/todos';
import { TodoService } from 'src/app/services/todo.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {

  todoData: ITodo[] = []

  constructor(private _todoService: TodoService) { }

  ngOnInit(): void {
    this._todoService.fetchTodo().subscribe({
      next: data => {
        this.todoData = data
      },
      error: err => {
        console.log(err);
      }
    })
  }

}
