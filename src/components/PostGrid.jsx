import PostCard from "./PostCard";

export default function PostGrid({ posts }) {
    return (
        <div className="post-grid">
            {posts.map((post) => (
                <PostCard key={post.id} post={post} />
            ))}
        </div>
    )
}

