import styles from "./Popup.module.scss";

interface Props {
  onClose: () => void;
  modalInfo: {
    title: string;
    text: string;
  };
}

const Popup = ({ onClose, modalInfo }: Props) => {
  return (
    <div className={styles.popupContainer}>
      <div className={styles.popupContainer__popup}>
        <h3 className={styles.popup__title}>{modalInfo.title}</h3>
        <p className={styles.popup__text}>{modalInfo.text}</p>
        <button onClick={onClose}>Close</button>
      </div>
      <div className={styles.popupContainer__overlay} onClick={onClose}></div>
    </div>
  );
};

export default Popup;
