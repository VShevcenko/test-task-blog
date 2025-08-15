'use client';

import { Provider } from 'react-redux';
import { store } from '@/store';
import { SWRConfig } from 'swr';

export function Providers({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>
    <SWRConfig 
      value={{
        errorRetryCount: 3,
        shouldRetryOnError: false,
        revalidateOnFocus: false,
      }}
    >
      {children}
    </SWRConfig>
  </Provider>;
}
