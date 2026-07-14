"use client";
const DislikeButtion = ({ blogSlug }: { blogSlug: string }) => {
  return (
    <div>
      <button
        onClick={() => {
          console.log("Dislike button for blog:", blogSlug);
        }}
      >
        Dislike: {blogSlug}
      </button>
    </div>
  );
};

export default DislikeButtion;
