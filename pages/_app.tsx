import React from "react";
import Link from "next/link";
import type {AppProps} from "next/app";

function App({Component, pageProps}: AppProps) {
    return (
        <>
        <div style={{fontFamily: "Arial, sans-serif"}}>
          <nav style={{display: "flex", gap: "20px", padding: "10px"}}> {/* nav for navigating between components*/}
            <Link href="/">Home</Link>
            <Link href="/counter">Counter!</Link>
            <Link href="/secret">Click me!</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <Component {...pageProps} />
        </div>
      </>
    );
}

export default App;