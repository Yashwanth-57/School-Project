import { useEffect } from "react";
import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push("/showSchools"); // Redirect to showSchools by default
  }, []);

  return <p>Redirecting...</p>;
}

