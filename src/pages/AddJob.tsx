import PageMeta from "../components/common/PageMeta";
import AddJobForm from "../components/jobs/AddJobForm";
import Breadcrumb from "../components/common/PageBreadCrumb";
import { useNavigate } from "react-router";

export default function AddJob() {
  const navigate = useNavigate();

  return (
    <>
      <PageMeta
        title="Add New Job | Empedia Panel"
        description="Add a new job position to the Empedia platform."
      />
      <div className="mx-auto w-full max-w-[1080px]">
        <Breadcrumb pageTitle="Add New Job" />

        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
          <AddJobForm
            onCancel={() => navigate("/jobs")}
            onSuccess={() => {
              console.log("Job added!");
              navigate("/jobs");
            }}
          />
        </div>
      </div>
    </>
  );
}
