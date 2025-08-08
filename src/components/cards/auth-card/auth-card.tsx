import * as React from "react"
export const AuthCard = ({ title, children }:{title: string, children: React.ReactNode}) => {
  return (
    <main className="w-full max-w-md mx-auto bg-[#f9f7fc]/80 dark:bg-[#201730]/80 backdrop-blur-sm rounded-3xl shadow-xl dark:shadow-2xl dark:shadow-black/20 p-8 md:p-10 border border-gray-200 dark:border-gray-800">
      <h2 className="text-lg font-semibold text-center text-gray-500 dark:text-gray-400 mb-6">
        {title}
      </h2>
      {children}
    </main>
  );
};