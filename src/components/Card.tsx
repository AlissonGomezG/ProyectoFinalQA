interface CardProps {
  children: React.ReactNode;
}

export function Card({ children }: CardProps) {
  return (
    <div className="rounded-xl bg-white shadow-lg p-2 w-full max-w-sm">
      {children}
    </div>
  );
}