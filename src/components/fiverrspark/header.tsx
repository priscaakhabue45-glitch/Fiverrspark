import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Zap } from "lucide-react";

export default function Header() {
  const avatarImage = PlaceHolderImages.find(p => p.id === 'avatar');

  return (
    <header className="border-b sticky top-0 bg-background/95 backdrop-blur-sm z-20">
      <div className="container flex items-center justify-between h-16 px-4 mx-auto max-w-6xl">
        <div className="flex items-center gap-2">
          <Zap className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold font-headline">FiverrSpark</h1>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost">Sign In</Button>
          <Avatar>
            {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={avatarImage.description} />}
            <AvatarFallback>FS</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
