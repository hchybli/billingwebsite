type TemplateProps = {
  children: React.ReactNode;
};

export default function Template({ children }: TemplateProps) {
  return <div className="min-h-0">{children}</div>;
}
