import styles from "./Customer.module.css";

function Customer({ name, phone, adress }) {
  return (
    <div className={styles.customer}>
      <h3 classname={styles.name}>{name}</h3>
      <p classname={styles.phone}>{phone}</p>
      <p classname={styles.adress}>{adress}</p>
    </div>
  );
}

export default Customer;
