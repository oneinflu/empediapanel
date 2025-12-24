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

interface InternshipsTableProps {
  positions: Position[];
  isLoading: boolean;
}

const InternshipsTable: React.FC<InternshipsTableProps> = ({ positions, isLoading }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5; // This would normally be calculated based on total positions and page size

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleEditPosition = (positionId: number) => {
    console.log(`Editing internship with ID: ${positionId}`);
  };

  const getStatusColor = (status: Position["status"]) => {
    switch (status) {
      case "Published": return "success";
      case "Draft": return "warning";
      case "Closed": return "error";
      default: return "gray";
    }
  };

  const getRecommendationColor = (status: Position["recommendationsStatus"]) => {
    switch (status) {
      case "Fresh": return "success";
      case "Stale": return "warning";
      case "Missing": return "error";
      default: return "gray";
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center p-4 w-full">
        <div className="animate-spin rounded-full border-4 border-gray-200 border-t-blue-600 w-8 h-8"></div>
      </div>
    );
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
                  Internship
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
                          <Badge size="sm" color="primary" className="ml-2">
                            Sponsored
                          </Badge>
                        )}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {position.company}
                      </span>
                      <div className="mt-1 flex items-center gap-2">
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
                        <Badge key={index} size="sm" color="gray">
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
                      <Link to={`/internships/${position.id}`}>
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

export default function Internships() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const fetchPositions = async () => {
      setIsLoading(true);
      try {
        // Mock data - only internships
        const mockPositions: Position[] = [
          {
            id: 1,
            title: "Software Engineering Intern",
            company: "TechCorp Inc.",
            type: "Internship",
            location: "San Francisco, CA (Remote)",
            skills: ["JavaScript", "React", "Node.js"],
            status: "Published",
            applicantsCount: 78,
            lastUpdated: "2023-09-15",
            recommendationsStatus: "Fresh",
            sponsored: true
          },
          {
            id: 2,
            title: "UX/UI Design Intern",
            company: "DesignHub",
            type: "Internship",
            location: "New York, NY (Hybrid)",
            skills: ["Figma", "UI Design", "Prototyping"],
            status: "Published",
            applicantsCount: 45,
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
            title: "Marketing Intern",
            company: "BrandMasters",
            type: "Internship",
            location: "Chicago, IL (On-site)",
            skills: ["Social Media", "Content Creation", "Analytics"],
            status: "Draft",
            applicantsCount: 0,
            lastUpdated: "2023-09-08",
            recommendationsStatus: "Missing",
            sponsored: false
          },
          {
            id: 5,
            title: "Product Management Intern",
            company: "InnovateTech",
            type: "Internship",
            location: "Boston, MA (Hybrid)",
            skills: ["Product Strategy", "User Research", "Agile"],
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
        console.error("Error fetching internships:", error);
        setIsLoading(false);
      }
    };

    fetchPositions();
  }, []);

  return (
    <>
      <PageMeta
        title="Internships | Empedia Admin"
        description="Manage internship listings in the Empedia platform"
      />
      <PageBreadcrumb pageTitle="Internships" />
      
      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Internships</h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Manage all internship opportunities for students and recent graduates.
            </p>
          </div>
          <Button variant="primary">Add New Internship</Button>
        </div>
      </div>

      <InternshipsTable positions={positions} isLoading={isLoading} />
    </>
  );
}