import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { Table, TableHeader, TableBody, TableRow, TableCell } from "../../components/ui/table";
import Badge from "../../components/ui/badge/Badge";
import Button from "../../components/ui/button/Button";

interface JobSeeker {
  id: number;
  name: string;
  photo: string;
  headline: string;
  skills: string[];
  location: string;
  experience: number;
  education: string;
  status: "Active" | "Suspended" | "Pending";
  joinedDate: string;
  applicationCount: number;
}

interface JobSeekersTableProps {
  jobSeekers: JobSeeker[];
  isLoading: boolean;
}

const JobSeekersTable: React.FC<JobSeekersTableProps> = ({ jobSeekers }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5; // This would normally be calculated based on total job seekers and page size

  const handlePageChange = (page: number) => {
    console.log(`Navigating to page ${page}`);
    setCurrentPage(page);
    // Here you would fetch the job seekers for the new page
  };

  const handleEditJobSeeker = (jobSeekerId: number) => {
    console.log(`Editing job seeker with ID: ${jobSeekerId}`);
    // Open edit modal or navigate to edit page
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "success";
      case "Pending": return "warning";
      case "Suspended": return "error";
      default: return "gray";
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <div className="min-w-[1000px]">
          <Table>
            {/* Table Header */}
            <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
              <TableRow>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Job Seeker
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Skills
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Location
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Experience
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Education
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Applications
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Status
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Actions
                </TableCell>
              </TableRow>
            </TableHeader>

            {/* Table Body */}
            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {jobSeekers.map((jobSeeker) => (
                <TableRow key={jobSeeker.id}>
                  <TableCell className="px-5 py-4 text-start">
                    <div className="flex items-center gap-3">
                      <img 
                        src={jobSeeker.photo} 
                        alt={jobSeeker.name} 
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div>
                        <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                          {jobSeeker.name}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {jobSeeker.headline}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    <div className="flex flex-wrap gap-1">
                      {jobSeeker.skills.map((skill, index) => (
                        <Badge key={index} size="sm" >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    {jobSeeker.location}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    {jobSeeker.experience} years
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    {jobSeeker.education}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    {jobSeeker.applicationCount}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    <Badge
                      size="sm"
                      color={getStatusColor(jobSeeker.status)}
                    >
                      {jobSeeker.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    <div className="flex gap-2">
                      <Link to={`/users/job-seekers/${jobSeeker.id}`}>
                        <Button
                          size="sm"
                          variant="outline"
                        >
                          View
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleEditJobSeeker(jobSeeker.id)}
                      >
                        Edit
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
      
      {/* Pagination */}
      <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3 dark:border-white/[0.05] sm:px-6">
        <div className="flex flex-1 justify-between sm:hidden">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
        <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-gray-700 dark:text-gray-400">
              Showing <span className="font-medium">1</span> to{" "}
              <span className="font-medium">{jobSeekers.length}</span> of{" "}
              <span className="font-medium">{jobSeekers.length}</span> results
            </p>
          </div>
          <div>
            <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function JobSeekers() {
  const [isLoading, setIsLoading] = useState(false);

  // Sample data
  const sampleJobSeekers: JobSeeker[] = [
    {
      id: 1,
      name: "John Smith",
      photo: "https://randomuser.me/api/portraits/men/11.jpg",
      headline: "Software Engineer with 5+ years experience",
      skills: ["JavaScript", "React", "Node.js"],
      location: "San Francisco, CA",
      experience: 5,
      education: "BS Computer Science",
      status: "Active",
      joinedDate: "2023-01-10",
      applicationCount: 12
    },
    {
      id: 2,
      name: "Emily Johnson",
      photo: "https://randomuser.me/api/portraits/women/12.jpg",
      headline: "UX/UI Designer passionate about user-centered design",
      skills: ["UI Design", "Figma", "User Research"],
      location: "New York, NY",
      experience: 3,
      education: "BFA Design",
      status: "Active",
      joinedDate: "2023-02-15",
      applicationCount: 8
    },
    {
      id: 3,
      name: "Michael Chen",
      photo: "https://randomuser.me/api/portraits/men/13.jpg",
      headline: "Data Scientist specializing in machine learning",
      skills: ["Python", "Machine Learning", "SQL"],
      location: "Boston, MA",
      experience: 4,
      education: "MS Data Science",
      status: "Pending",
      joinedDate: "2023-03-05",
      applicationCount: 5
    },
    {
      id: 4,
      name: "Sarah Williams",
      photo: "https://randomuser.me/api/portraits/women/14.jpg",
      headline: "Product Manager with agile methodology expertise",
      skills: ["Product Strategy", "Agile", "User Stories"],
      location: "Austin, TX",
      experience: 6,
      education: "MBA",
      status: "Active",
      joinedDate: "2023-01-25",
      applicationCount: 10
    },
    {
      id: 5,
      name: "David Rodriguez",
      photo: "https://randomuser.me/api/portraits/men/15.jpg",
      headline: "DevOps Engineer focused on cloud infrastructure",
      skills: ["AWS", "Docker", "Kubernetes"],
      location: "Seattle, WA",
      experience: 4,
      education: "BS Information Technology",
      status: "Suspended",
      joinedDate: "2023-02-08",
      applicationCount: 3
    },
  ];

  return (
    <>
      <PageMeta
        title="Job Seekers | Empedia Admin"
        description="Manage job seeker accounts in the Empedia platform"
      />
      <PageBreadcrumb pageTitle="Job Seekers" />
      
      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Job Seekers</h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Manage all job seeker accounts and their information.
            </p>
          </div>
          <Button
            as={Link}
            to="/users/job-seekers/add"
            size="md"
            startIcon={<span className="text-lg">+</span>}
          >
            Add New Job Seeker
          </Button>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center items-center p-4 w-full">
            <div className="animate-spin rounded-full border-4 border-gray-200 border-t-blue-600 w-8 h-8"></div>
          </div>
        ) : (
          <JobSeekersTable jobSeekers={sampleJobSeekers} isLoading={isLoading} />
        )}
      </div>
    </>
  );
}