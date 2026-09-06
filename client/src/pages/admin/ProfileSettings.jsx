import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../services/api";
import { FullPageLoader } from "../../components/Loader";

const ProfileSettings = () => {
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .get("/profile")
      .then((res) => setForm(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleStatChange = (index, key, value) => {
    setForm((prev) => {
      const stats = [...prev.stats];
      stats[index] = { ...stats[index], [key]: value };
      return { ...prev, stats };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.put("/profile", form);
      setForm(res.data.data);
      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) return <FullPageLoader />;

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-6">Profile Settings</h1>

      <form onSubmit={handleSubmit} className="card p-6 space-y-5 max-w-2xl">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium mb-1.5">Full Name</label>
            <input
              className="input-field"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Role / Title</label>
            <input
              className="input-field"
              value={form.role}
              onChange={(e) => handleChange("role", e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">Tagline</label>
          <input
            className="input-field"
            value={form.tagline}
            onChange={(e) => handleChange("tagline", e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">About Me</label>
          <textarea
            rows={5}
            className="input-field"
            value={form.about}
            onChange={(e) => handleChange("about", e.target.value)}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium mb-1.5">Profile Image URL</label>
            <input
              className="input-field"
              value={form.profileImage}
              onChange={(e) => handleChange("profileImage", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Resume URL</label>
            <input
              className="input-field"
              value={form.resumeUrl}
              onChange={(e) => handleChange("resumeUrl", e.target.value)}
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium mb-1.5">Email</label>
            <input
              className="input-field"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Location</label>
            <input
              className="input-field"
              value={form.location}
              onChange={(e) => handleChange("location", e.target.value)}
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium mb-1.5">GitHub URL</label>
            <input
              className="input-field"
              value={form.github}
              onChange={(e) => handleChange("github", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">LinkedIn URL</label>
            <input
              className="input-field"
              value={form.linkedin}
              onChange={(e) => handleChange("linkedin", e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Stats (shown on About section)</label>
          <div className="grid sm:grid-cols-2 gap-3">
            {form.stats.map((stat, i) => (
              <div key={i} className="flex gap-2">
                <input
                  className="input-field"
                  placeholder="Label"
                  value={stat.label}
                  onChange={(e) => handleStatChange(i, "label", e.target.value)}
                />
                <input
                  className="input-field w-24"
                  placeholder="Value"
                  value={stat.value}
                  onChange={(e) => handleStatChange(i, "value", e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default ProfileSettings;
