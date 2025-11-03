import { useQuery } from "@apollo/client/react";
import { GET_COMMENTS } from "../graphql/queries";
import { Avatar, Box, Grid, Typography } from "@mui/material";

function GetBlogsComments({ slug }) {
  const { loading, data, error } = useQuery(GET_COMMENTS, {
    variables: { slug },
  });

  console.log({ loading, error, data });
  console.log(slug);

  if (loading) return null;

  return (
    <Grid
      container
      sx={{
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
        borderRadius: "32px",
        padding: "24px",
        mt: "50px",
      }}
    >
      <Grid size={{ xs: 12 }}>
        <Typography component="h3" variant="h5">
          Comments
        </Typography>
        {data?.comments &&
          data.comments.map((comment) => (
            <Grid
              size={{ xs: 12 }}
              key={comment.id}
              sx={{
                border: "1px solid silver",
                padding: "10px",
                borderRadius: "5px",
                marginTop: "15px",
              }}
            >
              <Box variant="div" display="flex" alignItems="center">
                <Avatar
                  sx={{
                    background: "#3a3a3aff",
                    marginRight: "10px",
                  }}
                >
                  {comment.name[0]}
                </Avatar>
                <Typography variant="h6" component="h4">
                  {comment.name}
                </Typography>
              </Box>
              <Typography variant="p" component="p" padding={1}>
                {comment.text}
              </Typography>
            </Grid>
          ))}
        {!data?.comments?.length && (
          <Typography component="h6" variant="h6" color="gray">
            No comments
          </Typography>
        )}
      </Grid>
    </Grid>
  );
}

export default GetBlogsComments;
