import React from "react";
import { Route, Switch, useLocation } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/Toaster";
import Landing from "@/pages/Landing";
import LegalPage from "@/pages/LegalPage";

function NotFound() {
  return (
    <section className="py-24 text-center">
      <p className="font-heading text-6xl font-semibold text-brass/30">404</p>
      <h1 className="mt-3 font-heading text-2xl font-semibold text-ink dark:text-white">Page not found</h1>
      <p className="mt-2 text-sm text-ink/55 dark:text-white/55">The page you're looking for doesn't exist.</p>
      <a href="/" className="mt-6 inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-inkdeep dark:bg-blue-600 dark:text-white dark:hover:bg-blue-500">
        Back to generator
      </a>
    </section>
  );
}

function Router() {
  const [location] = useLocation();
  return (
    <Switch key={location}>
      <Route path="/" component={Landing} />
      <Route path="/legal/:slug">{(params) => <LegalPage slug={params.slug} />}</Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const reduceMotion = useReducedMotion();
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow">
        <motion.div
          key={location}
          initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <>
      <Layout>
        <Router />
      </Layout>
      <Toaster />
    </>
  );
}

export default App;
