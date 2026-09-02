import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router'

import type { Route } from './+types/root'
import { Provider } from 'react-redux'
import { store } from './store'
import { ToastContainer } from 'react-toastify'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConfigProvider } from 'antd'
import { useEffect, useState } from 'react'
import globalStyles from 'app/styles/index.css?url'
import toastifyStyles from 'react-toastify/dist/ReactToastify.css?url'
//import logoPng from './assets/logos/logo.png'

export const links: Route.LinksFunction = () => [
  { rel: 'stylesheet', href: globalStyles },
  //{ rel: 'icon', href: logoPng },
  { rel: 'stylesheet', href: toastifyStyles },
]

export function Layout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    try {
      const storedTheme = localStorage.getItem('theme')
      const systemDark = window.matchMedia(
        '(prefers-color-scheme: dark)',
      ).matches

      if (storedTheme === 'dark' || (!storedTheme && systemDark)) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    } catch (e) {
      console.error('Error setting theme', e)
    }
  }, [])

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        {/*
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        */}
        <meta name="viewport" content="width=1280" />
        <Meta />
        <Links />

        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var storedTheme = localStorage.getItem('theme');
                  var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var d = document.documentElement;
                  
                  if (storedTheme === 'dark' || (!storedTheme && systemDark)) {
                    d.classList.add('dark');
                  } else {
                    d.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  const PRIMARY_APP_COLOR = '#334155'

  // One QueryClient per app instance. Created in state so SSR renders do not
  // share a single module-level client across requests (hydration-safe).
  const [queryClient] = useState(() => new QueryClient())

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: PRIMARY_APP_COLOR,
          controlOutline: `${PRIMARY_APP_COLOR}33`,
        },
      }}
    >
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <ToastContainer
            position="bottom-right"
            autoClose={10000}
            newestOnTop
            closeOnClick={false}
            pauseOnHover
            draggable
            theme="colored"
            stacked
          />

          <Outlet />
        </QueryClientProvider>
      </Provider>
    </ConfigProvider>
  )
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = 'Oops!'
  let details = 'An unexpected error occurred.'
  let stack: string | undefined

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? '404' : 'Error'
    details =
      error.status === 404
        ? 'The requested page could not be found.'
        : error.statusText || details
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message
    stack = error.stack
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  )
}
