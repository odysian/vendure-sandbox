import { Injectable } from '@nestjs/common';
import {
  ID,
  Product,
  ProductService,
  RequestContext,
  TransactionalConnection,
  Translated,
} from '@vendure/core';

@Injectable()
export class FeaturedProductsService {
  private readonly maxResults = 8;

  constructor(
    private readonly connection: TransactionalConnection,
    private readonly productService: ProductService,
  ) {}

  async findFeaturedProducts(ctx: RequestContext): Promise<Array<Translated<Product>>> {
    // Step 1: find product ids whose custom field marks them as "Featured".
    const featuredProductIds = await this.connection
      .getRepository(ctx, Product)
      .createQueryBuilder('product')
      .select('product.id', 'id')
      .where('product."customFieldsDisplaybadge" = :badge', {
        badge: 'Featured',
      })
      .orderBy('product.createdAt', 'DESC')
      .take(this.maxResults)
      .getRawMany<{ id: ID }>();

    // Step 2: load each product through ProductService so Vendure returns translated API-ready entities.
    const products = await Promise.all(
      featuredProductIds.map(row => this.productService.findOne(ctx, row.id)),
    );

    // Step 3: remove any missing products from the final result.
    return products.filter(
      (product): product is Translated<Product> => product != null,
    );
  }
}
