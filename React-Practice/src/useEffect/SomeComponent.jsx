import { useEffect, useState } from "react";
const SomeComponent = () => {
  let [posts, setPosts] = useState([]);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState(null);
  const fetchPosts = async () => {
    try {
      let res = await fetch("https://jsonplaceholder.typicode.com/posts");
      let data = await res.json();

      setPosts(data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
      setError("cant fetch posts");
    }
  };

  //life cycle of function components
  //mounting
  //   useEffect(() => {
  //     fetchPosts();
  //   }, []);

  //updating
  //  useEffect(() => {
  //    fetchPosts();
  //  }, [posts]);

  //unmounting
  useEffect(() => {
      const fetchPosts = async () => {
        try {
          let res = await fetch("https://jsonplaceholder.typicode.com/posts");
          let data = await res.json();

          setPosts(data);
          setLoading(false);
        } catch (error) {
          setLoading(false);
          console.log(error.message);
          setError("cant fetch posts");
        }
      };
    fetchPosts();
  }, []);
  if (loading) return <h1>Loading...</h1>;

  if (error) return <h1 style={{ color: "red" }}>{error}</h1>;

  return (
    <div>
      <ul>
        {posts.map((i, index) => {
          return <li key={index}>{i.title}</li>;
        })}
      </ul>
    </div>
  );
};

export default SomeComponent;
