
import React, { useEffect, useState } from "react";
import {
  getMessages,
  updateMessageStatus,
  deleteMessage,
} from "../services/adminApi";

const AdminInbox = ({ token, onLogout }) => {
  const [messages, setMessages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [actionLoading, setActionLoading] = useState(false);

  // Load messages
  const loadMessages = async (isRefresh = false) => {
    try {
      setError("");

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const data = await getMessages(token);
      const messageList = data.messages || [];

      setMessages(messageList);

      // Keep selected message updated after refresh
      setSelected((previous) => {
        if (!previous) return null;

        return (
          messageList.find((item) => item._id === previous._id) || null
        );
      });
    } catch (err) {
      setError(err.message || "Failed to load messages.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, [token]);

  // Change message status
  const changeStatus = async (id, status) => {
    if (actionLoading) return;

    try {
      setActionLoading(true);
      setError("");

      const result = await updateMessageStatus(token, id, status);
      const updatedMessage = result.data;

      setMessages((previous) =>
        previous.map((item) =>
          item._id === id ? updatedMessage : item
        )
      );

      setSelected((previous) =>
        previous?._id === id ? updatedMessage : previous
      );
    } catch (err) {
      setError(err.message || "Status update failed.");
    } finally {
      setActionLoading(false);
    }
  };

  // Delete message
  const handleDelete = async () => {
    if (!selected || actionLoading) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");

      await deleteMessage(token, selected._id);

      setMessages((previous) =>
        previous.filter((item) => item._id !== selected._id)
      );

      setSelected(null);
    } catch (err) {
      setError(err.message || "Failed to delete message.");
    } finally {
      setActionLoading(false);
    }
  };

  const filteredMessages =
    filter === "all"
      ? messages
      : messages.filter((item) => item.status === filter);

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-slate-950 p-4 text-white md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Portfolio Inbox</h1>
            <p className="mt-1 text-sm text-slate-400">
              Manage visitor messages
            </p>
          </div>

          <button
            onClick={onLogout}
            className="rounded-lg border border-slate-700 px-4 py-2 hover:bg-slate-800"
          >
            Logout
          </button>
        </header>

        {/* Message Filters */}
        <div className="mb-6 flex flex-wrap gap-2">
          {["all", "unread", "read", "replied"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-lg px-4 py-2 capitalize ${
                filter === item
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-900 text-slate-400"
              }`}
            >
              {item}
              {item === "all" && ` (${messages.length})`}
            </button>
          ))}

          <button
            onClick={() => loadMessages(true)}
            disabled={refreshing}
            className="ml-auto rounded-lg bg-slate-800 px-4 py-2 disabled:opacity-50"
          >
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* Error */}
        {error && (
          <p className="mb-4 rounded-lg bg-red-950 p-3 text-red-300">
            {error}
          </p>
        )}

        {/* Loading */}
        {loading ? (
          <p className="text-slate-400">Loading messages...</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">

            {/* Message List */}
            <div className="space-y-3">
              {filteredMessages.map((item) => (
                <button
                  key={item._id}
                  onClick={() => {
                    setSelected(item);

                    if (item.status === "unread") {
                      changeStatus(item._id, "read");
                    }
                  }}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    selected?._id === item._id
                      ? "border-indigo-500 bg-slate-900"
                      : "border-slate-800 bg-slate-900/60 hover:bg-slate-900"
                  }`}
                >
                  <div className="flex justify-between gap-3">
                    <strong>{item.name}</strong>

                    <span className="text-xs capitalize text-indigo-300">
                      {item.status}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-slate-400">
                    {item.email}
                  </p>

                  <p className="mt-2 line-clamp-2 text-sm text-slate-300">
                    {item.message}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    {formatDate(item.createdAt)}
                  </p>
                </button>
              ))}

              {filteredMessages.length === 0 && (
                <p className="rounded-xl border border-slate-800 p-5 text-slate-400">
                  No messages found.
                </p>
              )}
            </div>

            {/* Selected Message Details */}
            <div className="min-h-80 rounded-xl border border-slate-800 bg-slate-900 p-6">
              {selected ? (
                <>
                  <h2 className="text-xl font-bold">
                    {selected.subject || "Portfolio Inquiry"}
                  </h2>

                  <div className="mt-4 space-y-2 text-sm text-slate-400">
                    <p>
                      <strong className="text-white">Name:</strong>{" "}
                      {selected.name}
                    </p>

                    <p>
                      <strong className="text-white">Email:</strong>{" "}
                      {selected.email}
                    </p>

                    <p>
                      <strong className="text-white">Contact:</strong>{" "}
                      {selected.contact || "Not provided"}
                    </p>

                    <p>
                      <strong className="text-white">Received:</strong>{" "}
                      {formatDate(selected.createdAt)}
                    </p>
                  </div>

                  <div className="my-6 border-t border-slate-700" />

                  <h3 className="mb-2 font-semibold">Message</h3>

                  <p className="whitespace-pre-wrap break-words text-slate-200">
                    {selected.message}
                  </p>

                  {/* Status Actions */}
                  <div className="mt-8">
                    <p className="mb-3 text-sm text-slate-400">
                      Update Message Status
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {["unread", "read", "replied"].map((status) => (
                        <button
                          key={status}
                          disabled={
                            actionLoading || selected.status === status
                          }
                          onClick={() =>
                            changeStatus(selected._id, status)
                          }
                          className="rounded-lg bg-indigo-600 px-3 py-2 text-sm capitalize hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Delete Action */}
                  <button
                    onClick={handleDelete}
                    disabled={actionLoading}
                    className="mt-6 rounded-lg border border-red-700 px-4 py-2 text-sm text-red-400 hover:bg-red-950 disabled:opacity-50"
                  >
                    {actionLoading ? "Please wait..." : "Delete Message"}
                  </button>
                </>
              ) : (
                <div className="flex h-full items-center justify-center text-slate-500">
                  Select a message to read
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminInbox;
