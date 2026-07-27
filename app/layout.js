import "./site.css";

export const metadata = {
  title: "Max Middeldorf | Logistikberatung für das Gesundheitswesen",
  description: "Strategische Beratung für Krankenhauslogistik, Versorgungssicherheit und operative Exzellenz.",
};

export default function RootLayout({ children }) {
  return <html lang="de"><body>{children}</body></html>;
}
