import ResourceManager from "../../components/ResourceManager";

const ManageProjects = () => (
  <ResourceManager
    title="Projects"
    endpoint="/projects"
    columns={[
      { key: "title", label: "Title" },
      {
        key: "technologies",
        label: "Technologies",
        render: (item) => (item.technologies || []).join(", "),
      },
      {
        key: "featured",
        label: "Featured",
        render: (item) => (item.featured ? "Yes" : "No"),
      },
    ]}
    fields={[
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea", required: true },
      { name: "image", label: "Image URL", type: "text" },
      {
        name: "technologies",
        label: "Technologies (comma separated)",
        type: "array",
        placeholder: "React, Node.js, MongoDB",
      },
      { name: "githubUrl", label: "GitHub URL", type: "text" },
      { name: "liveUrl", label: "Live Demo URL", type: "text" },
      { name: "featured", label: "Featured project", type: "checkbox" },
    ]}
  />
);

export default ManageProjects;
