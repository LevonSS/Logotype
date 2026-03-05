import styles from "./PostContainer.module.scss";

interface Props {
  children: React.ReactNode;
}
const PostContainer = ({ children }: Props) => {
  return <div className={styles.postContianer}>{children}</div>;
};

export default PostContainer;
