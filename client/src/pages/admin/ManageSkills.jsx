import ResourceManager from "../../components/ResourceManager";

const ManageSkills = () => (
  <ResourceManager
    title="Skills"
    endpoint="/skills"
    columns={[
      { key: "name", label: "Name" },
      { key: "category", label: "Category" },
      { key: "level", label: "Level", render: (item) => `${item.level}%` },
    ]}
    fields={[
      { name: "name", label: "Skill Name", type: "text", required: true },
      {
        name: "category",
        label:
          "Category (Languages, AI Tools, Frontend, Backend, Databases, Tools & Cloud, Core Strengths)",
        type: "text",
        required: true,
      },
      { name: "level", label: "Level (0-100)", type: "number", required: true },
      { name: "icon", label: "Icon (optional)", type: "text" },
    ]}
  />
);

export default ManageSkills;
