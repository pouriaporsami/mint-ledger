import './styles.css';
export const metadata = { "title": "Mint Ledger", "description": "Track spending against a monthly limit and inspect the category mix.", "openGraph": { "title": "Mint Ledger", "description": "Track spending against a monthly limit and inspect the category mix." } };
export default function Layout({ children }: {
    children: React.ReactNode;
}) { return <html lang="en"><body>{children}</body></html>; }
