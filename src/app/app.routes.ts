import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'product',

        pathMatch: 'full'
    },
    {
        path: 'product',
        loadComponent: () =>
            import('./pages/product-index.page/product-index.page')
            .then(m => m.ProductIndexPage)
    },
    {
        path: 'product/:id',
        loadComponent: () =>
            import('./pages/product-details.page/product-details.page')
                .then((m) => m.ProductDetailsPage)
    },
  {
    path: 'create' ,
    loadComponent: () =>
      import('./pages/product-create.page/product-create.page')
    .then(m => m.ProductCreatePage)
  }

];
