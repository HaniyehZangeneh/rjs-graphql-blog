import { useQuery } from "@apollo/client/react";
import { GET_BLOG_INFO } from "../graphql/queries";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../shared/Loader";
import { Avatar, Box, Container, Grid, Typography } from "@mui/material";
import WestIcon from "@mui/icons-material/West";
import sanitizeHtml from "sanitize-html";
import Comment from "../comment/Comment";
import GetBlogsComments from "../comment/GetBlogsComments";

function BlogPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { loading, data, error } = useQuery(GET_BLOG_INFO, {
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
          display="flex"
          justifyContent="start"
          alignItems="center"
          mt={6}
        >
          <WestIcon
            onClick={() => navigate(-1)}
            sx={{
              border: "2px solid #3a3a3aff",
              backgroundColor: "#3a3a3aff",
              color: "#fff",
              borderRadius: "50%",
              padding: "5px",
              fontSize: {
                xs: "1rem",
                sm: "1.3rem",
                md: "1.5rem",
                lg: "1.7rem",
                xl: "2rem",
              },
            }}
          />
          <Typography
            component="h2"
            fontWeight={600}
            sx={{
              width: "1280px",
              marginLeft: "20px",
              fontSize: {
                xs: "1.1rem",
                sm: "1.3rem",
                md: "1.5rem",
                lg: "1.7rem",
                xl: "2rem",
              },
            }}
          >
            {data.post.title}
          </Typography>
        </Grid>
        <Grid
          size={{ xs: 12 }}
          sx={{
            width: "100%",
            margin: "50px auto",
            display: "flex",
            alignItems: "cetner",
            justifyContent: "center",
          }}
        >
          <img
            src={data.post.coverPhoto.url}
            alt={data.post.title}
            style={{
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
              borderRadius: "32px",
              width: "100%  ",
              height: "auto",
              maxWidth: "1280px",
              display: "block",
            }}
          />
        </Grid>
        <Grid size={{ xs: 12 }} display="flex" alignItems="center" mt={5}>
          <Avatar
            sx={{
              width: { xs: "50px", sm: "60px", md: "80px", lg: "100px" },
              height: { xs: "50px", sm: "60px", md: "80px", lg: "100px" },
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
              borderRadius: "50%",
              marginRight: "15px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
              borderRadius: "50%",
            }}
            src={data.post.author.avatar.url}
            alt={data.post.author.name}
          />
          <div>
            <Typography
              component="h3"
              fontWeight={550}
              sx={{
                fontSize: {
                  xs: "1rem",
                  sm: "1.2rem",
                  md: "1.4rem",
                  lg: "1.5rem",
                  xl: "1.7rem",
                },
              }}
            >
              {data.post.author.name}
            </Typography>
            <Typography
              component="h4"
              fontWeight={500}
              sx={{
                fontSize: {
                  xs: "1rem",
                  sm: "1.2rem",
                  md: "1.4rem",
                  lg: "1.5rem",
                  xl: "1.7rem",
                },
              }}
            >
              {data.post.author.field}
            </Typography>
          </div>
        </Grid>
        <Grid>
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
              __html: sanitizeHtml(data.post.content.html),
            }}
          ></Box>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Comment slug={slug} />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <GetBlogsComments slug={slug} />
        </Grid>
      </Grid>
    </Container>
  );
}

export default BlogPage;
