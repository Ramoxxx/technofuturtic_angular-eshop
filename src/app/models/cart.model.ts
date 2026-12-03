import { ProductDetailsDto, ProductIndexDto } from './product.model';

export interface CartItem {
  product: ProductIndexDto;
  quantity: number;
}
