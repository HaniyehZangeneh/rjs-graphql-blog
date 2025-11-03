import { useQuery } from "@apollo/client/react";
import { GET_BLOGS_INFO } from "../graphql/queries";
import { Grid } from "@mui/material";
import CardEl from "../shared/CardEl";
import Loader from "../shared/Loader";

function Blog() {
  const { loading, data, error } = useQuery(GET_BLOGS_INFO);

  if (loading) return <Loader />;
  if (error) return <h2>Something went wrong</h2>;

  return (
    <Grid container spacing={3}>
      {data?.posts &&
        data.posts.map((post) => (
          <Grid key={post.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <CardEl posts={post} />
          </Grid>
        ))}
    </Grid>
  );
}

export default Blog;
