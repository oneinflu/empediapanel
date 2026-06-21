import PageMeta from "../components/common/PageMeta";
import AddCourseForm from "../components/courses/AddCourseForm";
import Breadcrumb from "../components/common/PageBreadCrumb";
import { useNavigate } from "react-router";

export default function AddCourse() {
  const navigate = useNavigate();

  return (
    <>
      <PageMeta
        title="Add New Course | Empedia Panel"
        description="Add a new course to the Empedia catalog."
      />
      <div className="mx-auto w-full max-w-[1080px]">
        <Breadcrumb pageTitle="Add New Course" />

        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
          <AddCourseForm
            onCancel={() => navigate("/courses")}
            onSuccess={() => {
              console.log("Course added!");
              navigate("/courses");
            }}
          />
        </div>
      </div>
    </>
  );
}
