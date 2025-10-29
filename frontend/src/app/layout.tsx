"use client";
import React from "react";
import { AuthProvider, useAuth } from "@/Store";
import Header from "@/components/layout/Header";
// import Footer from "@/components/layout/Footer";
// import "@/assets/globals.css";

// export const metadata = {
//   title: "Pitchbox",
//   description: "Boîte à idées",
// };

function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  return (
    <>
      {user && <Header />}
      <main>{children}</main>
      {/* <Footer /> */}
    </>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <AuthProvider>
          <LayoutWrapper>{children}</LayoutWrapper>
        </AuthProvider>
      </body>
    </html>
  );
}
