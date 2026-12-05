import { Component, inject } from "@angular/core";
import { RouterLink, RouterOutlet, Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { PrimeIcons } from "primeng/api";
import { TabsModule } from 'primeng/tabs';
import { filter, map } from "rxjs";
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
    selector: "page-account",
    templateUrl: "./account.html",
    imports: [RouterLink, RouterOutlet, TabsModule]
})
export class Account {
    private readonly router = inject(Router);
    private readonly route = inject(ActivatedRoute);

    protected readonly tabs = [
        { route: 'profile', icon: PrimeIcons.USER, label: 'Profile Info' },
        { route: 'messages', icon: PrimeIcons.ENVELOPE, label: 'Messages' },
        { route: 'documents', icon: PrimeIcons.FILE, label: 'Documents' },
    ];

    protected readonly activeTab = toSignal(
        this.router.events.pipe(
            filter((e): e is NavigationEnd => e instanceof NavigationEnd),
            map(() => this.currentChildPath())
        ),
        { initialValue: this.currentChildPath() }
    );

    private currentChildPath(): string {
        return this.route.firstChild?.snapshot.routeConfig?.path
            ?? '';
    }
}