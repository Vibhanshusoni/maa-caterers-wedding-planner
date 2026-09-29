import { lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { CartProvider } from "@/contexts/CartContext";
import { Layout } from "@/components/Layout";
const NotFound = lazy(() => import("@/pages/not-found"));
const Home = lazy(() => import("@/pages/home"));
const Menu = lazy(() => import("@/pages/menu"));
const Book = lazy(() => import("@/pages/book"));
const Services = lazy(() => import("@/pages/services"));
const Gallery = lazy(() => import("@/pages/gallery"));
const About = lazy(() => import("@/pages/about"));
const Contact = lazy(() => import("@/pages/contact"));
const ServiceLandingPage = lazy(async () => ({ default: (await import("@/pages/seo-landing")).ServiceLandingPage }));
const LocationLandingPage = lazy(async () => ({ default: (await import("@/pages/seo-landing")).LocationLandingPage }));
import { locationLandings, serviceLandings } from "@/data/landing-content";

const AdminLogin = lazy(() => import("@/pages/admin/login"));
const AdminDashboard = lazy(() => import("@/pages/admin/dashboard"));
const AdminBookings = lazy(() => import("@/pages/admin/bookings"));
const AdminMenu = lazy(() => import("@/pages/admin/menu"));

function Router() {
  return (
    <Switch>
      <Route path="/admin" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/bookings" component={AdminBookings} />
      <Route path="/admin/menu" component={AdminMenu} />

      <Route path="/">
        <Layout><Home /></Layout>
      </Route>
      <Route path="/services">
        <Layout><Services /></Layout>
      </Route>
      <Route path="/menu">
        <Layout><Menu /></Layout>
      </Route>
      <Route path="/book">
        <Layout><Book /></Layout>
      </Route>
      <Route path="/gallery">
        <Layout><Gallery /></Layout>
      </Route>
      <Route path="/about">
        <Layout><About /></Layout>
      </Route>
      <Route path="/contact">
        <Layout><Contact /></Layout>
      </Route>
      {serviceLandings.map((service) => (
        <Route key={service.path} path={service.path}>
          <Layout><ServiceLandingPage service={service} /></Layout>
        </Route>
      ))}
      {locationLandings.map((city) => {
        const path = `/wedding-caterers-in-${city.slug}`;
        return (
          <Route key={path} path={path}>
            <Layout><LocationLandingPage city={city} /></Layout>
          </Route>
        );
      })}
      <Route>
        <Layout><NotFound /></Layout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={new QueryClient()}>
      <TooltipProvider>
        <ThemeProvider>
          <LanguageProvider>
            <CartProvider>
              <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                <Suspense fallback={<div className="min-h-[50vh] bg-background" aria-label="Loading page" />}>
                  <Router />
                </Suspense>
              </WouterRouter>
              <Toaster />
            </CartProvider>
          </LanguageProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
