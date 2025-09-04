import { useForm } from "react-hook-form";
import Navbar from "../components/Navbar";
import styles from "../styles/addSchool.module.css";

export default function AddSchool() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      // Append all text fields
      formData.append("name", data.name);
      formData.append("address", data.address);
      formData.append("city", data.city);
      formData.append("state", data.state);
      formData.append("contact", data.contact);
      formData.append("email_id", data.email_id);

      // Append image
      if (data.image && data.image[0]) {
        formData.append("image", data.image[0]);
      }

      const res = await fetch("/api/schools/add", {
        method: "POST",
        body: formData, // multipart/form-data
      });

      if (res.ok) {
        alert("School added successfully!");
        reset();
      } else {
        const error = await res.json();
        alert("Error adding school: " + (error.error || "Unknown error"));
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Check console for details.");
    }
  };

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h2 className={styles.title}>Add a New School</h2>
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>

          {/* Name */}
          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              placeholder=" "
              {...register("name", { required: true })}
            />
            <label className={styles.label}>Name</label>
            {errors.name && <span className={styles.error}>Name is required</span>}
          </div>

          {/* Address */}
          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              placeholder=" "
              {...register("address", { required: true })}
            />
            <label className={styles.label}>Address</label>
            {errors.address && <span className={styles.error}>Address is required</span>}
          </div>

          {/* City */}
          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              placeholder=" "
              {...register("city", { required: true })}
            />
            <label className={styles.label}>City</label>
            {errors.city && <span className={styles.error}>City is required</span>}
          </div>

          {/* State */}
          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              placeholder=" "
              {...register("state", { required: true })}
            />
            <label className={styles.label}>State</label>
            {errors.state && <span className={styles.error}>State is required</span>}
          </div>

          {/* Contact */}
          <div className={styles.inputGroup}>
            <input
              type="number"
              className={styles.input}
              placeholder=" "
              {...register("contact", { required: true })}
            />
            <label className={styles.label}>Contact Number</label>
            {errors.contact && <span className={styles.error}>Contact is required</span>}
          </div>

          {/* Email */}
          <div className={styles.inputGroup}>
            <input
              type="email"
              className={styles.input}
              placeholder=" "
              {...register("email_id", { required: true })}
            />
            <label className={styles.label}>Email</label>
            {errors.email_id && <span className={styles.error}>Valid email is required</span>}
          </div>

          {/* Image */}
          <div className={styles.inputGroup}>
            <input
              type="file"
              className={`${styles.input} ${styles.fileInput}`}
              {...register("image", { required: true })}
              name="image"
            />
            <label className={styles.label}>Upload Image</label>
            {errors.image && <span className={styles.error}>Image is required</span>}
          </div>

          <button type="submit" className={styles.submit}>Add School</button>
        </form>
      </div>
    </>
  );
}







