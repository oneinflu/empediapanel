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



  const getRecommendationColor = (status: Position["recommendationsStatus"]): "success" | "warning" | "error" | "light" => {
    switch (status) {
      case "Fresh": return "success";
      case "Stale": return "warning";
      case "Missing": return "error";
      default: return "light";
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
                  <TableCell className="px-5 py-4 sm:px-6 text-start">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-500 dark:bg-blue-900/20 dark:text-blue-400 font-bold text-lg">
                        {position.company.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-800 dark:text-white/90">
                          {position.title}
                        </h3>
                        <span className="text-theme-xs text-gray-500 dark:text-gray-400">
                          {position.company}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-5 py-4 sm:px-6 text-start">
                  <Badge size="sm" color="primary">
                    {position.type}
                  </Badge>
                </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    <div className="flex flex-wrap gap-1">
                      {position.skills.slice(0, 2).map((skill, index) => (
                        <Badge key={index} size="sm" color="light">
                          {skill}
                        </Badge>
                      ))}
                      {position.skills.length > 2 && (
                        <Badge size="sm" color="light">
                          +{position.skills.length - 2}
                        </Badge>
                      )}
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
      <div className="mx-auto w-full max-w-[1080px]">
        <div className="flex items-center justify-between mb-6">
          <PageBreadcrumb pageTitle="Internships" />
          <Link to="/internships/add">
            <Button variant="primary">
              Add New Internship
            </Button>
          </Link>
        </div>

        <InternshipsTable positions={positions} isLoading={isLoading} />

        {/* Debug: Simulated API Response */}
        <div className="mt-8 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
          <div className="bg-gray-100 dark:bg-gray-800 px-4 py-2 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Simulated API Response (GET /api/v1/internships)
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
      </div>
    </>
  );
}