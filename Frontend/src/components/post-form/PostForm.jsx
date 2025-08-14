import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Input } from "../index";
import appwriteService from "../../appwrite/config";
import { useForm } from "react-hook-form";

export default function PostForm() {
  //   const { register, handleSubmit, watch, setValue, control } = useForm({
  //     defaultValues: {
  //       title: "",
  //       slug: "",
  //       content: "",
  //     },
  //   });

  const [topic, setTopic] = useState("");
  const [slug, setSlug] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  //   const submit = async (data) => {

  //   };
  const handleTitleChange = (e) => {
    const value = e.target.value;
    setTopic(value);
    setSlug(value.trim().toLowerCase().replace(/\s+/g, "-"));
  };

  const generateBlog = async () => {
    if (!topic) alert("Please Enter the Title of The Blog");

    setLoading(true);
    try {
      const response = await fetch("http://localhost:8000/blogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic }),
      });

      const result = await response.json();
      const blogData = result.data.blog;

      // Making A post in Appwrite

      await appwriteService.createPost({
        topic,
        slug,
        content:blogData.content
      });

      navigate(`/post/${slug}`)

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="w-full h-full p-6 bg-white shadow rounded-xl">
      <h1 className="text-3xl font-bold mb-6">Add New Blog</h1>
      <input
        type="text"
        placeholder="Enter title"
        value={topic}
        onChange={handleTitleChange}
        className="w-full p-4 border rounded mb-6"
      />
      <input
        type="text"
        value={slug}
        readOnly
        className="w-full p-4 border rounded mb-6 bg-gray-100"
      />
      <Button onClick={generateBlog} disabled={loading} className="w-full py-4 text-lg">
        {loading ? "Generating..." : "Generate Blog"}
      </Button>
    </div>
  );
}
