"use client";
import React from "react";
interface Props {
  error: Error;
}

export default function error({ error }: Props) {
  return (
    <div className="flex justify-center items-center h-screen w-full">
      <h1 className="text-2xl font-bold text-red-500">Something went wrong!</h1>
      <p className="text-red-500">{error.message}</p>
    </div>
  );
}
