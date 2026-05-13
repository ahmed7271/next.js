import React from "react";

export default function notFound() {
  return (
    <div className="flex justify-center items-center h-screen w-full">
      <h1 className="text-2xl font-bold text-red-500"> Not Found</h1>
      <p className="text-red-500">
        The page you are looking for does not exist.
      </p>
    </div>
  );
}
