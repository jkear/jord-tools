import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

export function Header() {
  return (
    <header className="glass rounded-lg mb-8 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-semibold">jord.tools Blog</h1>
        </div>
        <nav className="flex items-center space-x-6">
          <a href="#" className="hover:text-primary transition-colors">Home</a>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 hover:text-primary transition-colors">
              Topics
              <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="glass">
              <DropdownMenuItem>
                <a href="#" className="w-full">AI</a>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <a href="#" className="w-full">Music</a>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <a href="#" className="w-full">Politics</a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <a href="#" className="hover:text-primary transition-colors">Tools for AI</a>
          <a href="#" className="hover:text-primary transition-colors">About</a>
          <a href="#" className="hover:text-primary transition-colors">Contact</a>
          <Button variant="outline" size="sm" className="glass-hover">
            Subscribe
          </Button>
        </nav>
      </div>
    </header>
  );
}