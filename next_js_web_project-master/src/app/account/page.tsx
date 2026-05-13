import Button from "@/components/Button";
import Link from "next/link";

export default function Account() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Go to About</h1>
      <Link href="account/about">
      
        <Button />
      </Link>
    </div>
  );
}
