import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface UserAvatarUser {
  firstName?: string | null;
  lastName?: string | null;
  profileImageUrl?: string | null;
}

interface UserAvatarProps {
  user: UserAvatarUser | null | undefined;
  className?: string;
}

export function UserAvatar({ user, className }: UserAvatarProps) {
  const initials = user
    ? `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase() || "U"
    : "?";

  return (
    <Avatar className={className} data-testid="avatar-user">
      {user?.profileImageUrl && (
        <AvatarImage src={user.profileImageUrl} alt={user.firstName || "User"} />
      )}
      <AvatarFallback className="bg-primary/10 text-primary font-medium">
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
