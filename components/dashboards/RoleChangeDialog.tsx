type Role = "admin" | "owner" | "customer";

type Props = {
  role: Role;
};

export default function RoleChangeDialog({ role }: Props) {
  return (
    <span className="inline-flex min-w-24 justify-center rounded-full border border-white/15 px-3 py-1 text-sm capitalize text-[#F4F4F5]">
      {role}
    </span>
  );
}
