import { AppBar, Container, Toolbar, Typography } from "@mui/material";
import BookIcon from "@mui/icons-material/Book";

function Header() {
  return (
    <div>
      <Container maxWidth="xl">
        <AppBar
          position="sticky"
          sx={{
            borderRadius: "10px",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
            margin: "10px 0px",
            padding: "3px",
          }}
        >
          <Toolbar>
            <Typography
              component="h1"
              flex={1}
              fontWeight={700}
              sx={{
                fontSize: { xs: "1rem", sm: "1.2rem", md: "1.5rem" },
              }}
            >
              Weblog Project
            </Typography>
            <BookIcon />
          </Toolbar>
        </AppBar>
      </Container>
    </div>
  );
}

export default Header;
