import imagen from "../assets/imagen.jpeg";
import styles from "./Modelo.module.css";

export function Sql() {
  return (
    <div className={styles.card}>
      <h1>Las sentencias SQL son:</h1>
      <img src={imagen} alt="Mi_imagen" className={styles.imagen} />
    </div>
  );
}
