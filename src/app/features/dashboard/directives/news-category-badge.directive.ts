import { NewsCategory } from '@/core/services/news.service';
import { Directive, computed, input } from '@angular/core';

const BASE_CLASSES = 'text-[10px] uppercase font-bold px-2 py-0.5 rounded';

const CATEGORY_STYLES: Record<NewsCategory, string> = {
  Promo: 'bg-blue-50 text-blue-600',
  Product: 'bg-purple-50 text-purple-600',
  Commodity: 'bg-orange-50 text-orange-600',
  Tech: 'bg-green-50 text-green-600'
};

@Directive({
    selector: '[appNewsCategoryBadge]',
    host: {
        '[class]': 'badgeClasses()',
    },
})
export class NewsCategoryBadgeDirective {
    readonly category = input.required<NewsCategory>({ alias: 'appNewsCategoryBadge' });

    protected readonly badgeClasses = computed(() => {
        const key = (this.category() ?? '');
        // Categorie non riconosciute: nessun colore (comportamento invariato).
        return `${BASE_CLASSES} ${CATEGORY_STYLES[key] ?? ''}`;
    });
}
