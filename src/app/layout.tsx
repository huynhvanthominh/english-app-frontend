'use client';
import { ApolloProvider } from '@apollo/client/react';
import './global.css';
import { apolloClient } from '@/libs/apollo-client';
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
      ><ApolloProvider client={apolloClient}>
          <div className='main'>
            <div className='main-left'>Menu</div>
            <div className='main-right'>
              <div className='main-right-header'>Header</div>
              <div className='main-right-content'>{children}</div>
              <div className='main-right-footer'>Footer</div>
            </div>
          </div>
        </ApolloProvider>
      </body>
    </html>
  );
}
