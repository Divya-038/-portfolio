import ResourceManager from "../../components/ResourceManager";

const ManageExperience = () => (
  <ResourceManager
    title="Experience"
    endpoint="/experience"
    itemLabel={(i) => i.jobTitle}
    columns={[
      { key: "jobTitle", label: "Job Title" },
      { key: "company", label: "Company" },
      {
        key: "period",
        label: "Period",
        render: (item) => `${item.startDate} - ${item.endDate}`,
      },
    ]}
    fields={[
      { name: "jobTitle", label: "Job Title", type: "text", required: true },
      { name: "company", label: "Company", type: "text", required: true },
      { name: "startDate", label: "Start Date", type: "text", required: true },
      { name: "endDate", label: "End Date", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      {
        name: "technologies",
        label: "Technologies (comma separated)",
        type: "array",
        placeholder: "React, Node.js",
      },
    ]}
  />
);

export default ManageExperience;
