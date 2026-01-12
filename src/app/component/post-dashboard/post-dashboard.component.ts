import { Component, OnInit } from '@angular/core';
import { Ipost } from 'src/app/model/post';
import { PostService } from 'src/app/services/post.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  postData: Ipost[] = []

  constructor(private _postService: PostService) { }

  ngOnInit(): void {
    this._postService.fetchPost().subscribe({
      next: data => {
        this.postData = data
      },
      error: err => {
        console.log(err);
      }
    })
  }

}
