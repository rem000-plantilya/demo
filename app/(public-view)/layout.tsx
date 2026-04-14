import Nav from "../components/layout/Nav";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <Nav/>
            <div>{children}</div>
        </>

    );
}