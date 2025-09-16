import { Component, OnInit } from '@angular/core';
import { LayoutProps } from './layoutprops';
import { ActivatedRoute, Router } from '@angular/router';
import { filter, map } from "rxjs";
import { OAuthService } from 'angular-oauth2-oidc';
import { AuthgoogleService } from '../../authgoogle.service';

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent implements OnInit {
  props: LayoutProps = { titulo: "", subTitulo: "" }

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private oauthService: AuthgoogleService
  ) { }

  ngOnInit(): void {
    this.router.events.pipe(
      filter(() => this.activatedRoute.firstChild !== null),
      map(() => this.getDataFromRoute())
    ).subscribe((props: LayoutProps) => this.props = props)
    this.props = this.getDataFromRoute();
  }

  getDataFromRoute(): LayoutProps {
    let chindrenPath = this.activatedRoute.firstChild;

    while (chindrenPath?.firstChild) {
      chindrenPath = chindrenPath.firstChild;
    }

    return chindrenPath?.snapshot.data as LayoutProps;
  }

  logout(): void {
    this.oauthService.logout();
  }
}
