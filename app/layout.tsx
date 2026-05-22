import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Freelancer Hourly Rate Benchmarker — Compare Your Rates Against Market Data",
  description: "Analyze freelancer rates across platforms by skill, location, and experience. Get personalized pricing recommendations and stop undercharging."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="54e16047-1ec0-4d8c-a79c-38a1ad2da9e6"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
