"use client";

import { useEffect, useState, useMemo } from "react";
import { getSupabase } from "@/lib/supabase";

interface WaitlistEntry {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  city: string;
  occupation: string;
  interested_in: string[];
  stay_duration: string;
  pricing_interest: string;
  additional_comments: string | null;
  created_at: string;
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [entries, setEntries] = useState<WaitlistEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterOccupation, setFilterOccupation] = useState("");
  const [filterInterest, setFilterInterest] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (password === "builderhouse2026") {
      setAuthenticated(true);
      setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  }

  useEffect(() => {
    if (!authenticated) return;

    async function fetchEntries() {
      const { data } = await getSupabase()
        .from("waitlist")
        .select("*")
        .order("created_at", { ascending: false });

      if (data) setEntries(data);
      setLoading(false);
    }

    fetchEntries();
  }, [authenticated]);

  const filtered = useMemo(() => {
    return entries.filter((entry) => {
      const matchesSearch =
        !search ||
        entry.full_name.toLowerCase().includes(search.toLowerCase()) ||
        entry.email.toLowerCase().includes(search.toLowerCase()) ||
        entry.city.toLowerCase().includes(search.toLowerCase());

      const matchesOccupation =
        !filterOccupation || entry.occupation === filterOccupation;

      const matchesInterest =
        !filterInterest || entry.interested_in.includes(filterInterest);

      return matchesSearch && matchesOccupation && matchesInterest;
    });
  }, [entries, search, filterOccupation, filterInterest]);

  function exportCSV() {
    const headers = [
      "Name",
      "Email",
      "Phone",
      "City",
      "Occupation",
      "Interest",
      "Stay Duration",
      "Pricing Interest",
      "Comments",
      "Date",
    ];

    const rows = filtered.map((e) => [
      e.full_name,
      e.email,
      e.phone,
      e.city,
      e.occupation,
      e.interested_in.join(", "),
      e.stay_duration,
      e.pricing_interest,
      e.additional_comments || "",
      new Date(e.created_at).toLocaleDateString(),
    ]);

    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `waitlist-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
        <form
          onSubmit={handleLogin}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 w-full max-w-sm"
        >
          <h1 className="text-xl font-bold text-gray-900 text-center mb-6">
            Admin Access
          </h1>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none text-sm text-gray-900"
          />
          {passwordError && (
            <p className="mt-2 text-sm text-red-500">Wrong password</p>
          )}
          <button
            type="submit"
            className="mt-4 w-full bg-cyan-500 hover:bg-cyan-600 text-white font-medium py-3 rounded-full transition-colors"
          >
            Enter
          </button>
        </form>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Waitlist Dashboard
        </h1>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="Search name, email, city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none text-sm"
            />
            <select
              value={filterOccupation}
              onChange={(e) => setFilterOccupation(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white"
            >
              <option value="">All Occupations</option>
              <option>Student</option>
              <option>Founder</option>
              <option>Freelancer</option>
              <option>Employee</option>
              <option>Creator</option>
              <option>Business Owner</option>
              <option>Other</option>
            </select>
            <select
              value={filterInterest}
              onChange={(e) => setFilterInterest(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white"
            >
              <option value="">All Interests</option>
              <option>Hostel</option>
              <option>Coworking</option>
              <option>Both</option>
            </select>
            <button
              onClick={exportCSV}
              className="bg-cyan-500 hover:bg-cyan-600 text-white font-medium px-6 py-2.5 rounded-xl text-sm transition-colors"
            >
              Export CSV
            </button>
          </div>
          <p className="mt-3 text-sm text-gray-500">
            {filtered.length} of {entries.length} entries
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">
                    Name
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">
                    Email
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">
                    Phone
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">
                    City
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">
                    Occupation
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">
                    Interest
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">
                    Stay
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">
                    Pricing
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">
                    Comments
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((entry) => (
                  <tr key={entry.id} className="hover:bg-gray-50/50">
                    <td className="px-4 py-3 text-gray-900 font-medium whitespace-nowrap">
                      {entry.full_name}
                    </td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                      {entry.email}
                    </td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                      {entry.phone}
                    </td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                      {entry.city}
                    </td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                      {entry.occupation}
                    </td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                      {entry.interested_in.join(", ")}
                    </td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                      {entry.stay_duration}
                    </td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                      {entry.pricing_interest}
                    </td>
                    <td className="px-4 py-3 text-gray-500 max-w-[200px] truncate">
                      {entry.additional_comments || "-"}
                    </td>
                    <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                      {new Date(entry.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={10}
                      className="px-4 py-12 text-center text-gray-400"
                    >
                      No entries found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
