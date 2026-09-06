import { Mail, MailOpen, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import useResource from "../../hooks/useResource";
import { Spinner } from "../../components/Loader";

const Messages = () => {
  const { items, loading, update, remove } = useResource("/messages");

  const handleToggleRead = async (msg) => {
    try {
      await update(msg._id, { read: !msg.read });
    } catch (err) {
      toast.error("Failed to update message");
    }
  };

  const handleDelete = async (msg) => {
    if (!window.confirm(`Delete message from "${msg.name}"?`)) return;
    try {
      await remove(msg._id);
      toast.success("Message deleted");
    } catch (err) {
      toast.error("Failed to delete message");
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-6">Messages</h1>

      {loading ? (
        <div className="p-10 flex justify-center">
          <Spinner className="text-brand-600" />
        </div>
      ) : items.length === 0 ? (
        <p className="text-slate-500">No messages yet.</p>
      ) : (
        <div className="space-y-3">
          {items.map((msg) => (
            <div
              key={msg._id}
              className={`card p-5 ${!msg.read ? "border-l-4 border-l-brand-600" : ""}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{msg.name}</span>
                    <span className="text-xs text-slate-400">&lt;{msg.email}&gt;</span>
                    {!msg.read && <span className="badge">New</span>}
                  </div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    {msg.subject}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 whitespace-pre-line">
                    {msg.message}
                  </p>
                  <p className="text-xs text-slate-400 mt-2">
                    {new Date(msg.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleToggleRead(msg)}
                    className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                    aria-label="Toggle read"
                    title={msg.read ? "Mark as unread" : "Mark as read"}
                  >
                    {msg.read ? <MailOpen size={16} /> : <Mail size={16} />}
                  </button>
                  <button
                    onClick={() => handleDelete(msg)}
                    className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600"
                    aria-label="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Messages;
