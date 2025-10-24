import React, { useEffect, useRef } from "react";
import {
  useInfiniteQuery,
} from "@tanstack/react-query";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from "@tanstack/react-table";
import { fetchUsers } from "../api/usersApi";

interface User {
  id: number;
  name: string;
  email: string;
}

const UserTable: React.FC = () => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
    error,
  } = useInfiniteQuery({
    queryKey: ["users"],
    queryFn: ({ pageParam = 0 }) => fetchUsers({ pageParam }),
    getNextPageParam: (lastPage) => {
      // ✅ Correct next page logic for your API
      const nextPage =
        lastPage.currentPage < lastPage.totalPages
          ? lastPage.currentPage + 1
          : undefined;
      return nextPage;
    },
    initialPageParam: 0, // ✅ required in React Query v5
  });

  const users: User[] =
    data?.pages.flatMap((page) => page.users || []) ?? [];

  const columns: ColumnDef<User>[] = [
    { accessorKey: "id", header: "ID" },
    { accessorKey: "name", header: "Name" },
    { accessorKey: "email", header: "Email" },
  ];

  const table = useReactTable({
    data: users,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = loadMoreRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasNextPage, fetchNextPage]);

  if (status === "pending") return <p className="p-4">Loading users...</p>;
  if (status === "error") return <p className="p-4 text-red-500">{(error as Error).message}</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">User List</h2>

      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-100">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} className="border p-2 text-left">
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover:bg-gray-50">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="border p-2">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div ref={loadMoreRef} className="h-12 flex items-center justify-center">
        {isFetchingNextPage
          ? "Loading more..."
          : hasNextPage
          ? "Scroll down to load more"
          : "No more users"}
      </div>
    </div>
  );
};

export default UserTable;
