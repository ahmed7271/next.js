export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <h1 className="text-2xl font-bold">account layout </h1>
      {children}
    </div>
  );
}
