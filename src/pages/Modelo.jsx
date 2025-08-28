import imagen from "../assets/imagen.jpeg";
import styles from "./Modelo.module.css";

export function Modelo() {
  return (
    <div className={styles.card}>
      <h1>El modelo entidad relación es:</h1>
      <img src={imagen} alt="Mi_imagen" className={styles.imagen} />
    </div>
  );
}
