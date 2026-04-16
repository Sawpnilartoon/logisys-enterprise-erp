import React from 'react';
import { Link } from 'react-router-dom';

const Pagenotfound = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-9xl font-extrabold text-primary select-none opacity-20">404</h1>
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mt-4">Page Not Found</h2>
      <p className="mt-4 text-muted-foreground text-lg">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/login"
        className="mt-8 inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 py-2 transition-colors shadow-sm"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default Pagenotfound;
