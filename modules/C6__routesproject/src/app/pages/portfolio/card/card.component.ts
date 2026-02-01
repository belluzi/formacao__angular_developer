import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: false,
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent implements OnInit {
  // Recuperar parâmetros da rota (url): https://localhost:4200/portfolio/{1}
  constructor(
    private activeRoute: ActivatedRoute,
    private navigator: Router,
  ) {
    this.activeRoute.params.subscribe((res) => console.log(res));
    this.activeRoute.firstChild?.params.subscribe((res) => console.log(res));

    // Recuperar parâmetros de query da rota (url): https://localhost:4200/portfolio/1?{name=lucas&token=123}
    this.activeRoute.queryParams.subscribe((res) => console.log(res));
  }

  ngOnInit(): void {
    // setInterval(() => {
    //   this.navigator.navigate(['/']);
    // }, 5000);
  }
}
