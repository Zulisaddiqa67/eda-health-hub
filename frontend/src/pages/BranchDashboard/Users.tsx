import { Users as UsersIcon } from "lucide-react";

const Users = () => {
  return (
    <div className="py-6">
      <div className="flex items-center gap-3 mb-2">
        <h1 className="text-2xl font-bold text-foreground">Users</h1>
      </div>
      <p className="text-sm text-muted-foreground mb-8">Manage staff and admin accounts</p>
      <div className="flex flex-col items-center justify-center py-32 text-muted-foreground/40">
        <UsersIcon size={48} strokeWidth={1} />
        <p className="mt-4 text-sm">User management coming soon</p>
      </div>
    </div>
  );
};

export default Users;
