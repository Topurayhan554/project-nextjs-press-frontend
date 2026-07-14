import React from "react";

const BlogsLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      Blogs layout is special only for blogs router or nested router inside the
      blog directory
      {children}
    </div>
  );
};

export default BlogsLayout;
