'use client';
import { ApolloProvider } from '@apollo/client';
import { getClient } from '../lib/apollo-client';

export function Providers({ children }) {
  const client = getClient();
  
  return (
    <ApolloProvider client={client}>
      {children}
    </ApolloProvider>
  );
}