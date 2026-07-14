"use client";
const LikeButton = () => {
  return (
    <div>
      <button
        onClick={() => {
          console.log("Button click");
        }}
      >
        Click
      </button>
    </div>
  );
};

export default LikeButton;
