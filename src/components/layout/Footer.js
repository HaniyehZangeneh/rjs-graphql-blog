import { Container, Typography } from "@mui/material";

function Footer() {
  return (
    <Container maxWidth="xl">
      <Typography
        component="p"
        bgcolor="#f7f7f7"
        color="primary"
        padding="20px"
        fontSize="1.2rem"
        fontWeight={500}
        borderRadius="10px"
        textAlign="center"
        boxShadow="0 4px 12px rgba(0, 0, 0, 0.2)"
        margin="30px 0px"
        sx={{ fontSize: { xs: "0.91rem", sm: "1.2rem", md: "1.5rem" } }}
      >
        Weblog Project Using GraphQl | React Course
      </Typography>
    </Container>
  );
}

export default Footer;
