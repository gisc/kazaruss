import React, { useEffect, useState, createContext, useContext } from 'react';

const cx = (...a: (string | false | undefined)[]) => a.filter(Boolean).join(' ');

export function FileCard({ children }: { children: React.ReactNode }) { return <main className="file-card">{children}</main>; }
export function Header({ title, fact, intro }: { title: string; fact?: string; intro?: string }) {
    return <header className="file-header"><h1>{title}</h1>{fact && <p className="file-fact">{fact}</p>}{intro && <p className="file-intro">{intro}</p>}</header>;
}
export function Group({ label, heading, children }: { label: string; heading?: boolean; children: React.ReactNode }) {
    return <section className="file-group"><h2 className="file-group-label">{label}</h2>{children}</section>;
}
export function Text({ children }: { children: React.ReactNode }) { return <div className="file-text">{children}</div>; }
export function Paragraph({ children }: { children: React.ReactNode }) { return <p>{children}</p>; }
export function Caption({ children }: { children: React.ReactNode }) { return <p className="file-caption">{children}</p>; }
export function Facts({ items }: { items: { label: string; value: string }[] }) {
    return <dl className="file-facts">{items.map((i) => <div key={i.label}><dt>{i.label}</dt><dd>{i.value}</dd></div>)}</dl>;
}
export function Callout({ title, children }: { title: string; tone?: string; children: React.ReactNode }) {
    return <aside className="file-callout"><strong>{title}</strong><p>{children}</p></aside>;
}
export function Closing({ children }: { children: React.ReactNode }) { return <footer className="file-closing">{children}</footer>; }
export function Photos({ label, items }: { label: string; items: { src: string; alt: string }[] }) {
    return <figure className="file-photos" aria-label={label}>{items.map((i) => <img key={i.src} src={i.src} alt={i.alt} />)}</figure>;
}
export function FileButton({ variant = 'secondary', compact, selected, onClick, children }: any) {
    return <button type="button" className={cx('file-button', compact && 'is-compact')} data-variant={variant} aria-pressed={selected} onClick={onClick}>{children}</button>;
}

const RouteCtx = createContext('/');
const getPath = () => (window.location.hash.replace(/^#/, '') || '/');
export function FileRouter({ children }: { children: React.ReactNode }) {
    const [path, setPath] = useState(getPath());
    useEffect(() => {
        const h = () => { setPath(getPath()); window.scrollTo(0, 0); };
        window.addEventListener('hashchange', h);
        return () => window.removeEventListener('hashchange', h);
    }, []);
    return <RouteCtx.Provider value={path}>{children}</RouteCtx.Provider>;
}
export function Link({ to, className, children, ...rest }: any) { return <a href={'#' + to} className={className} {...rest}>{children}</a>; }
export function NavLink({ to, end, children }: any) {
    const path = useContext(RouteCtx);
    const active = end ? path === to : path.startsWith(to);
    return <a href={'#' + to} aria-current={active ? 'page' : undefined}>{children}</a>;
}
export function Routes({ children }: { children: React.ReactNode }) {
    const path = useContext(RouteCtx);
    const arr = React.Children.toArray(children) as React.ReactElement<any>[];
    const hit = arr.find((c) => c.props.path === path) ?? arr[0];
    return <>{hit.props.element}</>;
}
export function Route(_: { path: string; element: React.ReactNode }) { return null; }

export function useLocalState<T>(key: string, initial: T): [T, (v: T) => void, { ready: boolean; message: string }] {
    let ok = true;
    const read = (): T => { try { const s = window.localStorage.getItem(key); return s ? JSON.parse(s) : initial; } catch { ok = false; return initial; } };
    const [v, setV] = useState<T>(read);
    const set = (n: T) => { setV(n); try { window.localStorage.setItem(key, JSON.stringify(n)); } catch { /* storage blocked */ } };
    return [v, set, { ready: true, message: ok ? '' : 'Saving is blocked in this browser, so progress will reset when you close the page.' }];
}
