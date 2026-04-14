import { UserButton } from "@clerk/nextjs";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (<>
    <div className="content-center text-center justify-center px-48">
      <div className="shadow rounded-4xl text-center content-center">
        <UserButton />
      </div>
      
    </div>
    <div>{children}</div>

  </>

  );
}