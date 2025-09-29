import { useInfiniteQuery } from "@tanstack/react-query"
import { getPostsPaginated } from "./api/posts"

export default function PostListInfinite() {
    // const {
    //     status,
    //     error,
    //     data,
    //     isFetchingNextPage,
    //     hasNextPage,
    //     fetchNextPage,
    // } = useInfiniteQuery({
    //     queryKey: ["posts", "infinite"],
    //     getNextPageParam: prevData => prevData.nextPage,
    //     queryFn: ({ pageParam = 1 }) => getPostsPaginated(pageParam),
    // })

    const {
        data,
        error,
        status,
        isFetchingNextPage,
        hasNextPage,
        fetchNextPage,
    } = useInfiniteQuery({
        queryKey: ["posts", "infinite"],
        getNextPageParam: prevData => prevData.nextPage,
        queryFn: ({ pageParam = 1 }) => getPostsPaginated(pageParam)
    })

    if (status === "pending") return <h1>Loading...</h1>
    if (status === "error") return <h1>{JSON.stringify(error)}</h1>
    // console.log(data.pages.flatMap(data => data.posts))
    console.log(data.pages)
  return (
    <>
        <div>PostListInfinite</div>
        {data.pages.flatMap(data => data.posts).map(post => (
            <div key={post.id}>{post.title}</div>
        ))}
        {hasNextPage && (
            <button onClick={() => fetchNextPage()}>
                {isFetchingNextPage ? "Loading..." : "Load More"}
            </button>
        )}
    </>
  )
}
