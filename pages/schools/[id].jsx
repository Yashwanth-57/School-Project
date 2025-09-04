


// pages/schools/[id].jsx
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import styles from "../../styles/schoolDetail.module.css";

const SchoolDetail = () => {
  const router = useRouter();
  const { id } = router.query;

  const [school, setSchool] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchSchool = async () => {
      try {
        const res = await fetch(`/api/schools/${id}`);
        if (!res.ok) throw new Error("Failed to fetch school details");
        const data = await res.json();
        setSchool(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSchool();
  }, [id]);

  if (loading) return <p className={styles.loading}>Loading...</p>;
  if (!school) return <p className={styles.error}>School not found</p>;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <img
           src={school.image}
          alt={school.name}
          className={styles.image}
        />

        <div className={styles.info}>
          <h1 className={styles.title}>{school.name}</h1>
          <p className={styles.detail}><strong>Address:</strong> {school.address}</p>
          <p className={styles.detail}><strong>City:</strong> {school.city}</p>
          <p className={styles.detail}><strong>State:</strong> {school.state}</p>
          <p className={styles.detail}><strong>Contact:</strong> {school.contact}</p>
          <p className={styles.detail}><strong>Email:</strong> {school.email_id}</p>
        </div>
      </div>
    </div>
  );
};

export default SchoolDetail;
