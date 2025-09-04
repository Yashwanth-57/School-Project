import Link from "next/link";
import { useRouter } from "next/router";
import styles from "../styles/Navbar.module.css";

export default function Navbar() {
  const router = useRouter();

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>School Portal</div>
      <div className={styles.links}>
        <Link href="/showSchools" className={`${styles.link} ${router.pathname === "/showSchools" ? styles.active : ""}`}>
          Show Schools
        </Link>
        <Link href="/addSchool" className={`${styles.link} ${router.pathname === "/addSchool" ? styles.active : ""}`}>
          Add School
        </Link>
      </div>
    </nav>
  );
}


