import Post from "../../components/postContainer/post/Post";
import PostContainer from "../../components/postContainer/PostContainer";

import { usePosts } from "../../hooks/usePosts";
import styles from "./Content.module.scss";

const Content = ({ searchText }: { searchText?: string }) => {
  const { posts, isLoading } = usePosts();

  if (isLoading)
    return (
      <div className={styles.content}>
        <p className={styles.loading}>Loading...</p>
      </div>
    );

  const searchedPosts = searchText
    ? posts.filter(
        ({ title, text }) =>
          title.toLowerCase().includes(searchText?.toLowerCase()) ||
          text.toLowerCase().includes(searchText?.toLowerCase()),
      )
    : posts;

  return (
    <div className={styles.content}>
      <PostContainer>
        {searchedPosts &&
          searchedPosts.map((post) => (
            <Post key={Math.random() * (100 - 1) + 1} post={post} />
          ))}
        {searchedPosts.length === 0 && <p>No posts found.</p>}
      </PostContainer>
    </div>
  );
};

export default Content;
