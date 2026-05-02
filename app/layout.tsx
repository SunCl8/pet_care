import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "爪爪焕新 Pet Spa | 宠物洗护与造型",
  description: "爪爪焕新 Pet Spa 提供犬猫洗护、造型修剪、敏感肌护理和门店预约服务。",
  icons: {
    icon: "data:,",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
