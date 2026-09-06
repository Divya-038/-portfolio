import ResourceManager from "../../components/ResourceManager";

const ManageCertifications = () => (
  <ResourceManager
    title="Certifications"
    endpoint="/certifications"
    columns={[
      { key: "name", label: "Name" },
      { key: "issuer", label: "Issuer" },
      { key: "date", label: "Date" },
    ]}
    fields={[
      { name: "name", label: "Certificate Name", type: "text", required: true },
      { name: "issuer", label: "Issuing Organization", type: "text", required: true },
      { name: "date", label: "Date", type: "text", required: true },
      { name: "credentialId", label: "Credential ID", type: "text" },
      { name: "url", label: "Certificate URL", type: "text" },
      { name: "image", label: "Image URL", type: "text" },
    ]}
  />
);

export default ManageCertifications;
