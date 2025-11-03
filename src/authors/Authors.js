import { useQuery } from "@apollo/client/react";
import { GET_AUTHORS } from "../graphql/queries";
import { Avatar, Divider, Grid, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import Loader from "../shared/Loader";

function Authors() {
  const { loading, data, error } = useQuery(GET_AUTHORS);

  if (loading) return <Loader />;
  if (error) return <h2>Something went wrong</h2>;

  return (
    <Grid
      container
      sx={{ boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)", borderRadius: 4 }}
    >
      {data?.authors &&
        data.authors.map((author) => (
          <div key={author.id} style={{ width: "100%" }}>
            <Link
              to={`authors/${author.slug}`}
              style={{
                textDecoration: "none",
                color: "#3a3a3aff",
              }}
            >
              <Grid
                size={{ xs: 12 }}
                sx={{ padding: 2 }}
                display="flex"
                alignItems="center"
              >
                <Avatar src={author.avatar.url} sx={{ marginRight: "10px" }} />
                <Typography component="p" variant="p" fontWeight={500}>
                  {author.name}
                </Typography>
              </Grid>
            </Link>
            <Grid size={{ xs: 12 }}>
              <Divider variant="middle" />
            </Grid>
          </div>
        ))}
    </Grid>
  );
}

export default Authors;
