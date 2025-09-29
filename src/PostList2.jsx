import { useQueries, useQuery } from "@tanstack/react-query";
import { getPost, getPosts } from "./api/posts";

export default function PostList1() {
  const postsQuery = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
  });

  //let's say if u want to run query for each data from the postsQuery.data, u can't loop and usehook inside it like this
    // postsQuery.data.map(post => {
      // useQuery()
    // })
  // to get around that, u need to use useQueries hook, it let u pass the array of queries

  const queries = useQueries({
    queries: (postsQuery?.data ?? []).map(post => {
      return {
        queryKey: ["posts", post.id],
        queryFn: () => getPost(post.id),
      }
    }),
  })

  console.log(queries.map(q => q.data))
  // console.log(queries)

  if (postsQuery.status === "loading") return <h1>Loading...</h1>;
  if (postsQuery.status === "error") {
    return <h1>{JSON.stringify(postsQuery.error)}</h1>;
  }

  return (
    <div>
      <h1>Posts List 2</h1>
      <ol>
        {postsQuery.data.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ol>
    </div>
  );
}
