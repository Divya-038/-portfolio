import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import useResource from "../hooks/useResource";
import Modal from "./Modal";
import { Spinner } from "./Loader";

// `fields` describes the create/edit form:
//   { name, label, type: 'text'|'textarea'|'number'|'checkbox'|'array', required }
// `columns` describes the table:
//   { key, label, render?: (item) => ReactNode }
const emptyValueFor = (field) => {
  if (field.type === "checkbox") return false;
  if (field.type === "number") return 0;
  if (field.type === "array") return "";
  return "";
};

const ResourceManager = ({ title, endpoint, columns, fields, itemLabel = (i) => i.title || i.name }) => {
  const { items, loading, create, update, remove } = useResource(endpoint);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    const initial = {};
    fields.forEach((f) => (initial[f.name] = emptyValueFor(f)));
    setForm(initial);
    setEditingItem(null);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    const initial = {};
    fields.forEach((f) => {
      if (f.type === "array") {
        initial[f.name] = (item[f.name] || []).join(", ");
      } else {
        initial[f.name] = item[f.name] ?? emptyValueFor(f);
      }
    });
    setForm(initial);
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form };
      fields.forEach((f) => {
        if (f.type === "array") {
          payload[f.name] = form[f.name]
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        }
        if (f.type === "number") {
          payload[f.name] = Number(form[f.name]);
        }
      });

      if (editingItem) {
        await update(editingItem._id, payload);
        toast.success(`${title.slice(0, -1)} updated`);
      } else {
        await create(payload);
        toast.success(`${title.slice(0, -1)} created`);
      }
      setModalOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${itemLabel(item)}"? This cannot be undone.`)) return;
    try {
      await remove(item._id);
      toast.success(`${title.slice(0, -1)} deleted`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">{title}</h1>
        <button onClick={openCreate} className="btn-primary">
          <Plus size={16} /> Add {title.slice(0, -1)}
        </button>
      </div>

      <div className="card overflow-x-auto">
        {loading ? (
          <div className="p-10 flex justify-center">
            <Spinner className="text-brand-600" />
          </div>
        ) : items.length === 0 ? (
          <p className="p-10 text-center text-slate-500">No {title.toLowerCase()} yet. Add your first one.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-left">
                {columns.map((col) => (
                  <th key={col.key} className="px-4 py-3 font-medium text-slate-500">
                    {col.label}
                  </th>
                ))}
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id} className="border-b border-slate-100 dark:border-slate-800/60 last:border-0">
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3 max-w-xs truncate">
                      {col.render ? col.render(item) : String(item[col.key] ?? "")}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEdit(item)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                        aria-label="Edit"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(item)}
                        className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600"
                        aria-label="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? `Edit ${title.slice(0, -1)}` : `Add ${title.slice(0, -1)}`}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium mb-1.5">{field.label}</label>
              {field.type === "textarea" ? (
                <textarea
                  rows={4}
                  required={field.required}
                  value={form[field.name] ?? ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="input-field"
                />
              ) : field.type === "checkbox" ? (
                <input
                  type="checkbox"
                  checked={!!form[field.name]}
                  onChange={(e) => handleChange(field.name, e.target.checked)}
                  className="w-4 h-4"
                />
              ) : (
                <input
                  type={field.type === "number" ? "number" : "text"}
                  required={field.required}
                  value={form[field.name] ?? ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="input-field"
                  placeholder={field.placeholder}
                />
              )}
              {field.hint && <p className="text-xs text-slate-400 mt-1">{field.hint}</p>}
            </div>
          ))}

          <button type="submit" disabled={saving} className="btn-primary w-full">
            {saving ? "Saving..." : editingItem ? "Save Changes" : "Create"}
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default ResourceManager;
