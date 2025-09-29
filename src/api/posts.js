import axios from "axios";

export async function getPostsPaginated(page){
  return axios
    .get("http://localhost:3000/posts", {
      params: {_page: page, _sort: "title", _limit: 3},
    })
    .then(res => {
      const hasNext = page * 3 < parseInt(res.headers["x-total-count"])
      return {
        nextPage: hasNext ? page + 1 : undefined,
        previousPage: page > 1 ? page - 1 : undefined,
        posts: res.data
      }
    })
}

export async function getPosts() {
  return axios
    .get("http://localhost:3000/posts", { params: { _sort: "title" } })
    .then((res) => res.data);
}

export async function getPost(id) {
  return axios.get(`http://localhost:3000/posts/${id}`).then((res) => res.data);
}

export async function createPost({title, body}) {
  return axios
    .post("http://localhost:3000/posts", {
      title,
      body,
      userId: 1,
      id: Date.now().toString(),
    })
    .then((res) => res.data);
}

// URL params
// Sorting => url?_sort =title&_order=asc
// or desc
// Filtering => url?category=electronic&price_gte=100
// Pagination => url?_page=2&_limit=10
// Searching => url?q=laptop
