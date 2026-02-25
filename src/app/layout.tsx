import NextAuthProvider from "@/components/Providers/NextAuthProvider";
import { ThemeProvider } from "@/context/ThemeContext";
import { SidebarProvider } from "@/context/SidebarContext";
import "./globals.css";
import "flatpickr/dist/flatpickr.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="dark:bg-gray-900">
        <ThemeProvider>
          <SidebarProvider>
            <NextAuthProvider>{children}</NextAuthProvider>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
