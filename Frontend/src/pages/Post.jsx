import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import ReactMarkdown from "react-markdown";

export default function Post() {
  const [post, setPost] = useState(null);
  const navigate = useNavigate();
  const { slug } = useParams();

  useEffect(() => {
    if (slug) {
      appwriteService
        .getPost(slug)
        .then((post) => {
          if (post) setPost(post);
          else navigate("/");
        })
        .catch((err) => {
          console.error("Error fetching post:", err);
          navigate("/");
        });
    } else {
      navigate("/");
    }
  }, [slug, navigate]);

  const deletePost = () => {
    if (!post) return;
    appwriteService
      .deletePost(post.$id)
      .then(() => navigate("/"))
      .catch((error) => {
        console.error("Failed to delete post:", error);
      });
  };

  return post ? (
    <div className="w-full py-12 bg-gray-950 min-h-screen text-gray-200">
      <Container>
        <div className="w-full bg-gray-900 border border-gray-800 rounded-xl shadow-lg p-8">
  <h1 className="text-4xl font-extrabold text-white mb-6 leading-snug">
    <ReactMarkdown>{post.topic}</ReactMarkdown>
  </h1>
  <br />
  <div className="prose prose-invert max-w-none mb-10">
    <ReactMarkdown>{post.content}</ReactMarkdown>
  </div>
  <Button
    bgColor="bg-red-600"
    className="px-5 py-3 rounded-lg text-white font-semibold hover:bg-red-700"
    onClick={deletePost}
  >
    Delete Post
  </Button>
</div>
      </Container>
    </div>
  ) : null;
}
