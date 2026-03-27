import '@/styles/globals.css';
import Layout from '@/components/Layout';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { SITE_CONFIG } from '@/data/siteData';

export default function App({ Component, pageProps }) {
  const router = useRouter();

  // Google Analytics page tracking
  useEffect(() => {
    const handleRouteChange = (url) => {
      if (typeof window.gtag === 'function') {
        window.gtag('config', SITE_CONFIG.gtag, { page_path: url });
      }
    };
    router.events.on('routeChangeComplete', handleRouteChange);
    return () => router.events.off('routeChangeComplete', handleRouteChange);
  }, [router.events]);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <meta name="google-site-verification" content="gJh_p5Y7vtyj06umf-l2M4lWgc5yPcwhaZZq-jxC2BQ" />
      </Head>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  );
}
