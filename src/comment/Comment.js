import { Button, Grid, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { CREATE_COMMENT } from "../graphql/mutation";
import { ToastContainer, toast } from "react-toastify";

function Comment({ slug }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");
  const [createComment, { loading, data, error }] = useMutation(CREATE_COMMENT);

  const sendCommentHandler = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address.", {
        position: "top-center",
      });
      return;
    }

    if (data) {
      toast.success(
        "Your comment has been successfully submitted and is currently awaiting approval.",
        {
          position: "top-center",
        }
      );
    }

    if (name && email && text) {
      createComment({
        variables: { name: name, email: email, text: text, slug: slug },
      });
    } else {
      toast.warning("You must fill in all the fields !", {
        position: "top-center",
      });
    }
  };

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
        <Typography component="h2" variant="h5" fontWeight={550} mb={3} mt={3}>
          Send Comment
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <TextField
          label="User Name"
          variant="outlined"
          sx={{ width: "100%", mb: "20px" }}
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <TextField
          label="Email"
          variant="outlined"
          sx={{ width: "100%", mb: "20px" }}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <TextField
          label="Comment Text"
          variant="outlined"
          sx={{
            width: "100%",
            mb: "24px",
          }}
          multiline
          minRows={4}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </Grid>
      <Grid size={{ xs: 12 }}>
        {loading ? (
          <Button disabled variant="contained" onClick={sendCommentHandler}>
            Sending...
          </Button>
        ) : (
          <Button variant="contained" onClick={sendCommentHandler}>
            Send
          </Button>
        )}

        <ToastContainer />
      </Grid>
    </Grid>
  );
}

export default Comment;
