import React from "react";
import { Link } from "react-router-dom";

function PostCard({ topic, slug, content }) {
  return (
    <Link to={`/post/${slug}`}>
      <div className="w-full bg-gray-900 border border-gray-800 rounded-xl p-5 transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_12px_rgba(59,130,246,0.4)]">
        <h2 className="text-xl font-bold text-white mb-3">{topic}</h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          {content.length > 80 ? content.slice(0, 80) + "..." : content}
        </p>
      </div>
    </Link>
  );
}

export default PostCard;
