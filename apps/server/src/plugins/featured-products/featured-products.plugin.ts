import { PluginCommonModule, VendurePlugin } from '@vendure/core';

import { featuredProductsApiExtensions } from './featured-products.api-extension';
import { FeaturedProductsResolver } from './featured-products.resolver';
import { FeaturedProductsService } from './featured-products.service';

// This is the plugin entry point Vendure loads at startup.
@VendurePlugin({
  imports: [PluginCommonModule],
  providers: [FeaturedProductsService],
  shopApiExtensions: {
    // Add a new GraphQL field to the Shop API and connect it to our resolver.
    schema: featuredProductsApiExtensions,
    resolvers: [FeaturedProductsResolver],
  },
})
export class FeaturedProductsPlugin {}
