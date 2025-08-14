import React, { useState, useEffect } from "react";
import appwriteService from "../appwrite/config";
import { Container, PostCard } from "../components";

function Home() {
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    appwriteService
      .getPosts()
      .then((res) => {
        if (res?.documents) {
          setPosts(res.documents);
        } else if (Array.isArray(res)) {
          setPosts(res);
        } else {
          setPosts([]);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="w-full py-16 bg-gray-950 min-h-screen text-center flex items-center">
        <Container>
          <div className="animate-pulse text-gray-400 text-lg">
            Loading posts...
          </div>
        </Container>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="w-full py-16 bg-gray-950 min-h-screen">
        <Container>
          <div className="flex justify-center">
            <div className="bg-gray-900 border border-gray-700 shadow-xl rounded-xl p-8 max-w-md text-center">
              <h1 className="text-2xl font-bold text-white mb-2">
                No posts yet
              </h1>
              <p className="text-gray-400">Create a post to get started.</p>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="w-full py-12 bg-gray-950 min-h-screen rounded-3xl">
      <Container>
        <h1 className="text-3xl font-extrabold mb-8 text-white">
          Latest <span className="text-blue-500">Posts</span>
        </h1>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <div
              key={post.$id}
              className="transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] rounded-xl"
            >
              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <PostCard {...post} />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Home;
