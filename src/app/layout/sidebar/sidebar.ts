import { Component } from '@angular/core';
import { RouterLinkActive, RouterLink } from '@angular/router';

@Component({
    selector: 'app-sidebar',
    templateUrl: './sidebar.html',
    imports: [RouterLink, RouterLinkActive]
})
export class SideBar {
    protected readonly menuItems = [
        { label: 'Dashboard', route: '/dashboard', icon: 'pi pi-chart-line' },
        { label: 'Trade', route: '/trade', icon: 'pi pi-money-bill' },
        { label: 'Account', route: '/account', icon: 'pi pi-user' },
        { label: 'Settings', route: '/settings', icon: 'pi pi-cog' }
    ];
}