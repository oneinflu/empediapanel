import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import PageMeta from "../components/common/PageMeta";
import PageBreadcrumb from "../components/common/PageBreadCrumb";

import { Table, TableHeader, TableBody, TableRow, TableCell } from "../components/ui/table";
import Badge from "../components/ui/badge/Badge";
import Button from "../components/ui/button/Button";


interface Position {
  id: number;
  title: string;
  company: string;
  type: "Job" | "Internship";
  location: string;
  skills: string[];
  status: "Draft" | "Published" | "Closed";
  applicantsCount: number;
  lastUpdated: string;
  recommendationsStatus: "Fresh" | "Stale" | "Missing";
  sponsored: boolean;
}

interface JobsTableProps {
  positions: Position[];
  isLoading: boolean;
}

const JobsTable: React.FC<JobsTableProps> = ({ positions, isLoading }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5; // This would normally be calculated based on total positions and page size

  const handlePageChange = (page: number) => {
    console.log(`Navigating to page ${page}`);
    setCurrentPage(page);
    // Here you would fetch the positions for the new page
  };


  const handleEditPosition = (positionId: number) => {
    console.log(`Editing position with ID: ${positionId}`);
    // Open edit modal or navigate to edit page
  };

  
  const getStatusColor = (status: Position["status"]) => {
    switch (status) {
      case "Published": return "success";
      case "Draft": return "warning";
      case "Closed": return "error";
      default: return "light";
    }
  };

  const getRecommendationColor = (status: Position["recommendationsStatus"]) => {
    switch (status) {
      case "Fresh": return "success";
      case "Stale": return "warning";
      case "Missing": return "error";
      default: return "light";
    }
  };

  if (isLoading) {
    return <div className="p-6 text-center">Loading...</div>;
  }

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
                  Position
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
                  Applicants
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Last Updated
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Recommendations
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
              {positions.map((position) => (
                <TableRow key={position.id}>
                  <TableCell className="px-5 py-4 text-start">
                    <div>
                      <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                        {position.title}
                        {position.sponsored && (
                          <span className="ml-2">
                            <Badge size="sm" color="primary">
                              Sponsored
                            </Badge>
                          </span>
                        )}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {position.company}
                      </span>
                      <div className="mt-1 flex items-center gap-2">
                        <Badge size="sm" color="light">
                          {position.type}
                        </Badge>
                        <Badge
                          size="sm"
                          color={getStatusColor(position.status)}
                        >
                          {position.status}
                        </Badge>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    <div className="flex flex-wrap gap-1">
                      {position.skills.map((skill, index) => (
                        <Badge key={index} size="sm" color="light">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    {position.location}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    {position.applicantsCount.toLocaleString()}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    {position.lastUpdated}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    <Badge
                      size="sm"
                      color={getRecommendationColor(position.recommendationsStatus)}
                    >
                      {position.recommendationsStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    <div className="flex gap-2">
                      <Link to={`/jobs/${position.id}`}>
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
                        onClick={() => handleEditPosition(position.id)}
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
              Showing page <span className="font-medium">{currentPage}</span> of{" "}
              <span className="font-medium">{totalPages}</span>
            </p>
          </div>
          <div>
            <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              {[...Array(totalPages)].map((_, index) => (
                <Button
                  key={index}
                  variant={currentPage === index + 1 ? "primary" : "outline"}
                  size="sm"
                  onClick={() => handlePageChange(index + 1)}
                >
                  {index + 1}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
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

export default function Jobs() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const fetchPositions = async () => {
      setIsLoading(true);
      try {
        // Mock data
        const mockPositions: Position[] = [
          {
            id: 1,
            title: "Senior Frontend Developer",
            company: "TechCorp Inc.",
            type: "Job",
            location: "San Francisco, CA (Remote)",
            skills: ["React", "TypeScript", "Redux"],
            status: "Published",
            applicantsCount: 47,
            lastUpdated: "2023-09-15",
            recommendationsStatus: "Fresh",
            sponsored: true
          },
          {
            id: 2,
            title: "UX/UI Designer",
            company: "DesignHub",
            type: "Job",
            location: "New York, NY (Hybrid)",
            skills: ["Figma", "Adobe XD", "User Research"],
            status: "Published",
            applicantsCount: 32,
            lastUpdated: "2023-09-12",
            recommendationsStatus: "Fresh",
            sponsored: false
          },
          {
            id: 3,
            title: "Data Science Intern",
            company: "DataWorks Analytics",
            type: "Internship",
            location: "Remote",
            skills: ["Python", "Machine Learning", "SQL"],
            status: "Published",
            applicantsCount: 89,
            lastUpdated: "2023-09-10",
            recommendationsStatus: "Stale",
            sponsored: false
          },
          {
            id: 4,
            title: "DevOps Engineer",
            company: "CloudNative Solutions",
            type: "Job",
            location: "Austin, TX (On-site)",
            skills: ["AWS", "Docker", "Kubernetes"],
            status: "Draft",
            applicantsCount: 0,
            lastUpdated: "2023-09-08",
            recommendationsStatus: "Missing",
            sponsored: false
          },
          {
            id: 5,
            title: "Full Stack Developer",
            company: "WebSolutions Ltd",
            type: "Job",
            location: "London, UK (Remote)",
            skills: ["Node.js", "React", "MongoDB"],
            status: "Closed",
            applicantsCount: 64,
            lastUpdated: "2023-08-25",
            recommendationsStatus: "Stale",
            sponsored: true
          }
        ];
        
        // Simulate network delay
        setTimeout(() => {
          setPositions(mockPositions);
          setIsLoading(false);
        }, 1000);
      } catch (error) {
        console.error("Error fetching positions:", error);
        setIsLoading(false);
      }
    };

    fetchPositions();
  }, []);

  return (
    <>
      <PageMeta
        title="Jobs | Empedia Admin"
        description="Manage job listings in the Empedia platform"
      />
      <PageBreadcrumb pageTitle="Jobs" />
      
      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Jobs</h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Manage all job listings and opportunities.
            </p>
          </div>
          <Link to="/jobs/add">
            <Button variant="primary">Add New Position</Button>
          </Link>
        </div>
      </div>

      <JobsTable positions={positions} isLoading={isLoading} />

      {/* Debug: Simulated API Response */}
      <div className="mt-8 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
        <div className="bg-gray-100 dark:bg-gray-800 px-4 py-2 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
            Simulated API Response (GET /api/v1/jobs)
          </span>
          <span className="text-[10px] text-blue-600 bg-blue-100 dark:bg-blue-900/30 px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
            200 OK
          </span>
        </div>
        <div className="bg-gray-900 p-4 overflow-x-auto max-h-96 custom-scrollbar">
          <pre className="text-xs font-mono text-blue-400 whitespace-pre-wrap">
            {JSON.stringify({
              status: "success",
              count: positions.length,
              data: positions
            }, null, 2)}
          </pre>
        </div>
      </div>
    </>
  );
}