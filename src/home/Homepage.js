import { Container, Grid, Typography } from "@mui/material";
import Authors from "../authors/Authors";
import Blog from "../blog/Blog";

function Homepage() {
  return (
    <Container maxWidth="xl">
      <Grid container spacing={3} sx={{ padding: 3 }}>
        <Grid size={{ xs: 12, md: 3 }} sx={{ mt: 4 }}>
          <Typography
            component="h3"
            sx={{
              mb: 3,
              fontWeight: 700,
              fontSize: {
                xs: "1.2rem",
                sm: "1.2rem",
                md: "1.3rem",
                xl: "1.5rem ",
              },
            }}
          >
            Authors
          </Typography>
          <Authors />
        </Grid>
        <Grid size={{ xs: 12, md: 9 }} sx={{ mt: 4 }}>
          <Typography
            component="h3"
            sx={{
              mb: 3,
              fontWeight: 700,
              fontSize: {
                xs: "1.2rem",
                sm: "1.2rem",
                md: "1.3rem",
                xl: "1.5rem",
              },
            }}
          >
            Blogs
          </Typography>
          <Blog />
        </Grid>
      </Grid>
    </Container>
  );
}

export default Homepage;
