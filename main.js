
"use client";

import { FC, ReactNode } from "react";
import { Toaster } from "react-hot-toast";

interface ProvidersProps {
  children: ReactNode;
}

const Providers: FC<ProvidersProps> = ({ children }) => {
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      {children}
    </>
  );
};

export default Providers;
import { cva, VariantProps } from "class-variance-authority";
import { ButtonHTMLAttributes, FC } from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";



const buttonVariants = cva(
    "active:scale-95 inline-flex items-center rounded-md text-sm font-medium transition-color focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
    {
        variants: {
            variant: {
                default: "bg-slate-900 text-white hover:bg-slate-800",
                ghost: "bg-transparent hover:text-slate-900 hover:bg-slate-200"
            },
            size: {
            default: "h-10 py-2 px-4",
            sm: "h-9 px-2",
            lg: "h-11 px-8",
        },
        },
        defaultVariants: {
            variant: "default",
            size: "default"
        }
    }
)

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants>{
    isLoading?: boolean
}

const Button: FC<ButtonProps> = ({className, children, variant, isLoading, size, ...props}) => {
    return <button className={cn(buttonVariants({variant, size, className}))} disabled={isLoading} {...props}>
        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
        {children}
    </button>
}

export default Button

"use client";

import Button from "@/components/ui/Button";
import { sign } from "crypto";
import { FC, useState } from "react";
import { signIn } from "next-auth/react";
import toast from "react-hot-toast";
import { error } from "console";

interface pageProps {}

const page: FC<pageProps> = ({}) => {
  const [isLoading, setIsloading] = useState<boolean>(false);

  async function loginWithGoogle() {
    setIsloading(true);
    try {
        throw new Error('dosentmatter')
      await signIn("google");
    } catch (error) {
        //display error 
        toast.error('Something went wrong with your login.')
    } finally {
      setIsloading(false);
    }
  }

  return (
    <>
      <div className="flex m-h-full items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full flex flex-col items-center max-w-md space-y-8">
          <div className="flex flex-col items-center gap-8">
            logo
            <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
              Sign in to your account
            </h2>
          </div>

          <Button
            isLoading={isLoading}
            type="button"
            className="max-w-sm mx-auto w-full flex items-center justify-center"
            onClick={loginWithGoogle}
          >
            {!isLoading && (
              <svg
                className="mr-2 h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
              >
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.42 30.47 0 24 0 14.62 0 6.51 5.38 2.48 13.22l7.98 6.19C12.27 13.27 17.7 9.5 24 9.5z"
                />
                <path
                  fill="#34A853"
                  d="M46.1 24.5c0-1.6-.14-3.13-.4-4.5H24v9.02h12.45c-.54 2.91-2.17 5.37-4.6 7.03l7.07 5.49C43.46 37.67 46.1 31.58 46.1 24.5z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.46 28.41a14.48 14.48 0 0 1 0-8.82L2.48 13.4A24.001 24.001 0 0 0 0 24c0 3.92.94 7.64 2.48 10.6l7.98-6.19z"
                />
                <path
                  fill="#4285F4"
                  d="M24 48c6.48 0 11.91-2.13 15.87-5.96l-7.07-5.49c-2.03 1.37-4.65 2.2-8.8 2.2-6.3 0-11.73-3.77-14.54-9.13l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                />
              </svg>
            )}
            Google
          </Button>
        </div>
      </div>
    </>
  );
};

export default page;
