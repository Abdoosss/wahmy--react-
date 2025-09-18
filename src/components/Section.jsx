export default function Section({ title, subtitle, children }) {
    return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 bg-theme-primary transition-colors duration-300">
    <h2 className="text-2xl font-bold text-theme-primary transition-colors duration-300" style={{ color: "var(--brand-brown)" }}>{title}</h2>
    {subtitle && <p className="mt-1 text-theme-secondary transition-colors duration-300">{subtitle}</p>}
    <div className="mt-6">{children}</div>
    </section>
    );
}