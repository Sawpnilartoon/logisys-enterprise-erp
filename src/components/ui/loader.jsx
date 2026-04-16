import { Truck } from "lucide-react";

export const Loader = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background/95 backdrop-blur-md">
      <div className="relative flex flex-col items-center gap-6 p-10">
        {/* Animated Track */}
        <div className="relative w-48 h-1 bg-muted rounded-full overflow-hidden">
          <div className="absolute inset-0 bg-primary/20" />
          <div className="absolute inset-y-0 left-0 w-1/2 bg-primary animate-loader-slide" />
        </div>

        {/* Truck Icon with Drive Animation */}
        <div className="relative">
          <div className="absolute -inset-4 bg-primary/10 rounded-full blur-xl animate-pulse" />
          <Truck className="h-16 w-16 text-primary animate-bounce-slow" />
        </div>

        {/* Text and Pulse */}
        <div className="flex flex-col items-center gap-2">
          <h3 className="text-xl font-bold tracking-tight text-foreground animate-pulse">
            Logisys ERP
          </h3>
          <p className="text-sm font-medium text-muted-foreground">
            Initializing secure modules...
          </p>
        </div>

        {/* Custom Styles for animations */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes loader-slide {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(200%); }
          }
          .animate-loader-slide {
            animation: loader-slide 1.5s infinite linear;
          }
          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          .animate-bounce-slow {
            animation: bounce-slow 1s infinite ease-in-out;
          }
        `}} />
      </div>
    </div>
  );
};

export default Loader;
