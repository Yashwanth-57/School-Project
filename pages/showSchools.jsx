import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Link from "next/link";
import styles from "../styles/showSchools.module.css";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/schools/get")
      .then((res) => res.json())
      .then((data) => setSchools(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredSchools = schools.filter((school) =>
    school.name.toLowerCase().includes(search.toLowerCase()) ||
    school.city.toLowerCase().includes(search.toLowerCase()) ||
    school.state.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h2 className={styles.title}>All Schools</h2>

        <input
          type="text"
          placeholder="Search by name, city, or state..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.searchInput}
        />

        <div className={styles.grid}>
          {filteredSchools.map((school) => (
            <div key={school.id} className={styles.card}>
              <img
             src={school.image}
                alt={school.name}
                className={styles.image}
              />

              <div className={styles.cardBody}>
                {/* Only the name is clickable */}
                <Link href={`/schools/${school.id}`} className={styles.schoolLink}>
                  <h3 className={styles.schoolName}>{school.name}</h3>
                </Link>
                <p className={styles.schoolAddress}>{school.address}</p>
                <p className={styles.schoolCity}>{school.city}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}




