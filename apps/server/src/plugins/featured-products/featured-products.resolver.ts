import { Query, Resolver } from '@nestjs/graphql';
import { Ctx, RequestContext } from '@vendure/core';

import { FeaturedProductsService } from './featured-products.service';

@Resolver()
export class FeaturedProductsResolver {
  constructor(private readonly featuredProductsService: FeaturedProductsService) {}

  // When GraphQL clients query featuredProducts, delegate the work to the service.
  @Query()
  featuredProducts(@Ctx() ctx: RequestContext) {
    return this.featuredProductsService.findFeaturedProducts(ctx);
  }
}
