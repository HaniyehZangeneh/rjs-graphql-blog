import { useQuery } from "@apollo/client/react";
import { GET_AUTHOR } from "../graphql/queries";
import { useParams } from "react-router-dom";
import { Avatar, Box, Container, Grid, Typography } from "@mui/material";
import sanitizeHtml from "sanitize-html";
import CardEl from "../shared/CardEl";
import Loader from "../shared/Loader";

function AuthorPage() {
  const { slug } = useParams();
  const { loading, data, error } = useQuery(GET_AUTHOR, {
    variables: { slug: slug },
  });

  if (loading) return <Loader />;
  if (error)
    return (
      <h3
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "800px",
        }}
      >
        Something went wrong...
      </h3>
    );

  return (
    <Container maxWidth="xl">
      <Grid container>
        <Grid
          size={{ xs: 12 }}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: "50px",
          }}
        >
          <Avatar
            src={data.author.avatar.url}
            alt={data.author.name}
            sx={{
              width: { xs: 120, sm: 180, md: 250, xl: 350 },
              height: { xs: 120, sm: 180, md: 250, xl: 350 },
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
              borderRadius: "50%",
            }}
          />
          <Typography
            component="h2"
            sx={{
              fontSize: {
                xs: "1.4rem",
                sm: "1.6rem",
                md: "1.7rem",
                lg: "1.9rem",
                xl: "2rem",
              },
              marginTop: 4,
            }}
          >
            {data.author.name}
          </Typography>
          <Typography
            component="h3"
            sx={{
              fontSize: {
                xs: "1.2rem",
                sm: "1.5rem",
                md: "1.6rem",
                lg: "1.7rem",
                xl: "1.8rem",
              },
              marginTop: 2,
              color: "text.secondary",
            }}
          >
            {data.author.field}
          </Typography>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Box
            sx={{
              fontSize: {
                xs: "1rem",
                sm: "1.1rem",
                md: "1.2rem",
                lg: "1.3rem",
                xl: "1.4rem",
              },
              textAlign: "justify",
            }}
            dangerouslySetInnerHTML={{
              __html: sanitizeHtml(data.author.description.html),
            }}
          ></Box>
        </Grid>
        <Grid>
          <Typography
            component="h2"
            mt={5}
            mb={3}
            sx={{
              fontSize: {
                xs: "1.2rem",
                sm: "1.3rem",
                md: "1.4rem",
                lg: "1.5rem",
                xl: "1.7rem",
              },
              fontWeight: 500,
            }}
          >
            {data.author.name}'s Blogs
          </Typography>
        </Grid>
      </Grid>
      <Grid container spacing={3} mb={5} maxWidth="xl">
        {data.author.post.map((post) => (
          <Grid key={post.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <CardEl posts={post} showAuthor={false} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default AuthorPage;
