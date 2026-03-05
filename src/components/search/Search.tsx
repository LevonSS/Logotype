import { useEffect, useRef, useState } from "react";
import { TRANSITION_DELAY } from "../../utils/constants";
import styles from "./Search.module.scss";

interface Props {
  setSearchText: (text: string) => void;
}

const Search = ({ setSearchText }: Props) => {
  const [openInput, setOpenmInput] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const delayFocus = setTimeout(() => {
      if (openInput && inputRef.current) {
        inputRef.current.focus();
      }
    }, TRANSITION_DELAY);

    return () => {
      clearTimeout(delayFocus);
    };
  }, [openInput]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    setSearchText(e.target.value);
  };

  return (
    <div className={styles.search}>
      <input
        className={`${styles.search__text} ${
          openInput ? styles["search__text--active"] : ""
        }`}
        type="text"
        name="search"
        ref={inputRef}
        value={inputValue}
        onChange={handleInput}
        placeholder="search"
      />
      <span
        className={styles.search__button}
        onClick={() => setOpenmInput((prev) => !prev)}
      ></span>
    </div>
  );
};

export default Search;
