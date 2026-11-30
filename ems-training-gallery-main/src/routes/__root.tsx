import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Страницата не е намерена</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Страницата, която търсите, не съществува или е преместена.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Към началото
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Страницата не се зареди
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Възникна грешка. Опитайте отново или се върнете към началото.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Опитай отново
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Към началото
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Golden Gym Central — фитнес клуб в Благоевград" },
      {
        name: "description",
        content:
          "Golden Gym Central — фитнес, персонални и групови тренировки и EMS студио в центъра на Благоевград.",
      },
      { name: "author", content: "Golden Gym Central" },
      { name: "theme-color", content: "#151515" },
      { property: "og:site_name", content: "Golden Gym Central" },
      { property: "og:locale", content: "bg_BG" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png?v=10", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700&family=Unbounded:wght@500;700;800;900&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="bg">
      <head>
        <HeadContent />
        <link rel="manifest" href="/manifest.json" />
<meta name="theme-color" content="#000000" />
<meta name="mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<link rel="apple-touch-icon" href="/favicon.png" />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
            <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 9998, overflow: 'hidden' }}>
        <span style={{ position: 'absolute', left: '2%', fontSize: '14px', color: 'white', opacity: 0.9, animation: 'snowOne 11s linear infinite' }}>❄</span>
        <span style={{ position: 'absolute', left: '10%', fontSize: '18px', color: 'white', opacity: 0.8, animation: 'snowOne 14s linear infinite', animationDelay: '2s' }}>❄</span>
        <span style={{ position: 'absolute', left: '18%', fontSize: '12px', color: 'white', opacity: 0.9, animation: 'snowOne 9s linear infinite', animationDelay: '4s' }}>❄</span>
        <span style={{ position: 'absolute', left: '26%', fontSize: '16px', color: 'white', opacity: 0.8, animation: 'snowOne 12s linear infinite', animationDelay: '1s' }}>❄</span>
        <span style={{ position: 'absolute', left: '34%', fontSize: '14px', color: 'white', opacity: 0.9, animation: 'snowOne 15s linear infinite', animationDelay: '3s' }}>❄</span>
        <span style={{ position: 'absolute', left: '42%', fontSize: '20px', color: 'white', opacity: 0.8, animation: 'snowOne 10s linear infinite', animationDelay: '5s' }}>❄</span>
        <span style={{ position: 'absolute', left: '50%', fontSize: '13px', color: 'white', opacity: 0.9, animation: 'snowOne 13s linear infinite', animationDelay: '0.5s' }}>❄</span>
        <span style={{ position: 'absolute', left: '58%', fontSize: '17px', color: 'white', opacity: 0.8, animation: 'snowOne 11s linear infinite', animationDelay: '6s' }}>❄</span>
        <span style={{ position: 'absolute', left: '66%', fontSize: '15px', color: 'white', opacity: 0.9, animation: 'snowOne 9s linear infinite', animationDelay: '2.5s' }}>❄</span>
        <span style={{ position: 'absolute', left: '74%', fontSize: '19px', color: 'white', opacity: 0.8, animation: 'snowOne 14s linear infinite', animationDelay: '4.5s' }}>❄</span>
        <span style={{ position: 'absolute', left: '82%', fontSize: '14px', color: 'white', opacity: 0.9, animation: 'snowOne 12s linear infinite', animationDelay: '1.5s' }}>❄</span>
        <span style={{ position: 'absolute', left: '90%', fontSize: '16px', color: 'white', opacity: 0.8, animation: 'snowOne 10s linear infinite', animationDelay: '3.5s' }}>❄</span>
        <span style={{ position: 'absolute', left: '96%', fontSize: '13px', color: 'white', opacity: 0.9, animation: 'snowOne 13s linear infinite', animationDelay: '5.5s' }}>❄</span>
      </div>
      <style>{`@keyframes snowOne { 0% { transform: translateY(-30px); opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { transform: translateY(110vh); opacity: 0; } }`}</style>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Към съдържанието
      </a>
      <SiteHeader />
      <main id="content">
        <Outlet />
      </main>
      <SiteFooter />
    </QueryClientProvider>
  );
}
