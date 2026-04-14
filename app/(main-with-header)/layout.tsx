export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <div>with header</div>
            <div>{children}</div>
        </>

    );
}