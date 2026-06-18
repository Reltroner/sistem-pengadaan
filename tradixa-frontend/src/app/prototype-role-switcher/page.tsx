import PageContainer from "@/components/layout/PageContainer";
import PagePlaceholder from "@/components/data-display/PagePlaceholder";

export default function RoleSwitcherPage() {
  return (
    <PageContainer>
      <PagePlaceholder
        title="Prototype Role Switcher"
        description="Development-only tool to simulate different user roles and permissions."
        items={[
          "List of mock users/roles",
          "One-click login as role",
          "Current session inspector"
        ]}
      />
    </PageContainer>
  );
}
