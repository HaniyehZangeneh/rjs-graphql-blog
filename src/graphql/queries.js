import { gql } from "@apollo/client";

const GET_BLOGS_INFO = gql`
  query {
    posts {
      author {
        name
        avatar {
          url
        }
      }
      title
      slug
      id
      coverPhoto {
        url
      }
    }
  }
`;

const GET_AUTHORS = gql`
  query {
    authors {
      name
      id
      slug
      avatar {
        url
      }
    }
  }
`;

const GET_AUTHOR = gql`
  query getAuthor($slug: String!) {
    author(where: { slug: $slug }) {
      name
      field
      description {
        html
      }
      avatar {
        url
      }
      post {
        id
        slug
        title
        coverPhoto {
          url
        }
      }
    }
  }
`;

const GET_BLOG_INFO = gql`
  query GetPostInfo($slug: String!) {
    post(where: { slug: $slug }) {
      slug
      title
      content {
        html
      }
      coverPhoto {
        url
      }
      author {
        name
        field
        avatar {
          url
        }
      }
    }
  }
`;

const GET_COMMENTS = gql`
  query GetCommentsBySlug($slug: String!) {
    comments(where: { post: { slug: $slug } }) {
      id
      name
      text
    }
  }
`;

export { GET_BLOGS_INFO, GET_AUTHORS, GET_AUTHOR, GET_BLOG_INFO, GET_COMMENTS };
