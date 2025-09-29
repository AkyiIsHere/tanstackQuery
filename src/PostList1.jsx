import { useQuery } from "@tanstack/react-query";
import { getPosts } from "./api/posts";

export default function PostList1() {
  const postsQuery = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
    // staleTime: 3000
    // refetchInterval: 1000
    // initialData: [{ id: 1, title: "Initial Data"}],
  });

  //first time loading the page
  // postsQuery.fetchStatus === "fetching"
  // postsQuery.status = "pending"

  //after finished fetching 
  // postsQuery.fetchStatus === "idle"
  // postsQuery.status === "success" //if success
  // postsQuery.status === "error" //if failed

  // if you go to another page whenre the same queryKey is used, and the data status is already success then the fetchStatus will start feching again and the data status remain success. When the fetching is done the fetchstatus will be chaned to idle and the data status is resulted in either success or error

  if (postsQuery.status === "pending") return <h1>Loading...</h1>;
  if (postsQuery.status === "error") {
    return <h1>{JSON.stringify(postsQuery.error)}</h1>;
  }

  return (
    <div>
      <h1>Posts List 1</h1>
      <ol>
        {postsQuery.data.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ol>
    </div>
  );
}
