import type { AppProps } from "next/app";
import Head from "next/head";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageWrapper from "@/components/Layout";
import { AuthProvider } from "@/context/AuthContext";

import "@/styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Shambhawi Kumari | Full Stack Developer</title>
        <meta
          name="description"
          content="Portfolio of Shambhawi Kumari, a Full Stack Developer specializing in React, Next.js, Firebase, and modern web applications."
        />
        <meta
          name="keywords"
          content="Shambhawi Kumari, Full Stack Developer, React, Next.js, Firebase, Portfolio"
        />
        <meta name="author" content="Shambhawi Kumari" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Shambhawi Kumari | Portfolio" />
        <meta
          property="og:description"
          content="Explore my projects, skills, and experience as a Full Stack Developer."
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/favicon.svg" />
        <meta name="theme-color" content="#F6C1CC" />
      </Head>
      <AuthProvider>
        <Navbar />
        <PageWrapper>
          <Component {...pageProps} />
        </PageWrapper>
        <Footer />
      </AuthProvider>
    </>
  );
}
