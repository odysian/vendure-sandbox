import gql from 'graphql-tag';

// GraphQL schema extension: this plugin adds featuredProducts to the root Query type.
export const featuredProductsApiExtensions = gql`
  extend type Query {
    featuredProducts: [Product!]!
  }
`;
