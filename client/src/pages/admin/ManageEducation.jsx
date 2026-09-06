import ResourceManager from "../../components/ResourceManager";

const ManageEducation = () => (
  <ResourceManager
    title="Education"
    endpoint="/education"
    itemLabel={(i) => i.degree}
    columns={[
      { key: "degree", label: "Degree" },
      { key: "institution", label: "Institution" },
      {
        key: "period",
        label: "Period",
        render: (item) => `${item.startYear} - ${item.endYear}`,
      },
    ]}
    fields={[
      { name: "degree", label: "Degree", type: "text", required: true },
      { name: "institution", label: "Institution", type: "text", required: true },
      { name: "startYear", label: "Start Year", type: "text", required: true },
      { name: "endYear", label: "End Year", type: "text", required: true },
      { name: "grade", label: "Grade / CGPA", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
    ]}
  />
);

export default ManageEducation;
