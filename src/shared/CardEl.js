import {
  Avatar,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  Divider,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";

function CardEl({
  posts: { title, slug, coverPhoto, author },
  showAuthor = true,
}) {
  return (
    <Card sx={{ boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)", borderRadius: 4 }}>
      {showAuthor && (
        <CardHeader
          avatar={<Avatar src={author.avatar.url} />}
          title={
            <Typography component="p" variant="p" sx={{ fontWeight: "600" }}>
              {author.name}
            </Typography>
          }
        />
      )}

      <CardMedia
        image={coverPhoto.url}
        component="img"
        height="194"
        alt={slug}
      />

      <CardContent>
        <Typography
          fontWeight={600}
          sx={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {title}
        </Typography>
      </CardContent>
      <Divider variant="middle" sx={{ marginBottom: "20px" }} />
      <CardActions>
        <Link to={`/blogs/${slug}`} style={{ width: "100%" }}>
          <Button
            variant="outlined"
            sx={{
              width: "100%",
              borderRadius: 3,
              marginBottom: "20px",
              fontWeight: "600",
              transition: "all 0.2s ease",
              "&:hover": {
                backgroundColor: (theme) => theme.palette.primary.main,
                color: "#fff",
                borderColor: (theme) => theme.palette.primary.main,
              },
            }}
          >
            Read The Blog
          </Button>
        </Link>
      </CardActions>
    </Card>
  );
}

export default CardEl;
