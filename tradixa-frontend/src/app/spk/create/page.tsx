import PageContainer from "@/components/layout/PageContainer";
import PagePlaceholder from "@/components/data-display/PagePlaceholder";

export default function SpkCreatePage() {
  return (
    <PageContainer>
      <PagePlaceholder
        title="SPK Input"
        description="Form for creating a new Surat Perintah Kerja (SPK)."
        items={[
          "Form fields for SPK metadata",
          "Item/Service list input",
          "Approval routing selection",
          "Document upload"
        ]}
      />
    </PageContainer>
  );
}
