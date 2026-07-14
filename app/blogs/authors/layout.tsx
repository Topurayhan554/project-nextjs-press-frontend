import React from "react";

const AuthorsLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      Authors layout is special only for Authors router or nested router inside
      the Authors directory
      {children}
    </div>
  );
};

export default AuthorsLayout;
