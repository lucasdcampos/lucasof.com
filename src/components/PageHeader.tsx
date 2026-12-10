interface PageHeaderProps {
  title: string;
  children?: React.ReactNode;
}

export default function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <header className={children ? 'mb-12' : 'mb-7'}>
      <h1 className="text-3xl font-bold">{title}</h1>
      {children && <p className="mt-2 max-w-[39rem] text-muted">{children}</p>}
    </header>
  );
}
