import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { Table, TableHeader, TableBody, TableRow, TableCell } from "../../components/ui/table";
import Badge from "../../components/ui/badge/Badge";
import Button from "../../components/ui/button/Button";

interface Company {
  id: number;
  name: string;
  logo: string;
  industry: string;
  location: string;
  employeesCount: number;
  jobsPosted: number;
  status: string;
  joinedDate: string;
}

interface CompaniesTableProps {
  companies: Company[];
  isLoading: boolean;
}

const CompaniesTable: React.FC<CompaniesTableProps> = ({ companies }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5; // This would normally be calculated based on total companies and page size

  const handlePageChange = (page: number) => {
    console.log(`Navigating to page ${page}`);
    setCurrentPage(page);
    // Here you would fetch the companies for the new page
  };

  const handleEditCompany = (companyId: number) => {
    console.log(`Editing company with ID: ${companyId}`);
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
                  Company
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Industry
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
                  Employees
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Jobs Posted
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
                  Joined Date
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
              {companies.map((company) => (
                <TableRow key={company.id}>
                  <TableCell className="px-5 py-4 text-start">
                    <div className="flex items-center gap-3">
                      <img 
                        src={company.logo} 
                        alt={company.name} 
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div>
                        <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                          {company.name}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    {company.industry}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    {company.location}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    {company.employeesCount}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    {company.jobsPosted}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    <Badge
                      size="sm"
                      color={getStatusColor(company.status)}
                    >
                      {company.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    {new Date(company.joinedDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    <div className="flex gap-2">
                      <Link to={`/users/companies/${company.id}`}>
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
                        onClick={() => handleEditCompany(company.id)}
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
              <span className="font-medium">{companies.length}</span> of{" "}
              <span className="font-medium">{companies.length}</span> results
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

export default function Companies() {
  const [isLoading, setIsLoading] = useState(false);

  // Sample data
  const sampleCompanies: Company[] = [
    {
      id: 1,
      name: "TechCorp Inc.",
      logo: "https://randomuser.me/api/portraits/men/1.jpg",
      industry: "Technology",
      location: "San Francisco, CA",
      employeesCount: 250,
      jobsPosted: 12,
      status: "Active",
      joinedDate: "2023-01-15"
    },
    {
      id: 2,
      name: "DesignHub",
      logo: "https://randomuser.me/api/portraits/men/2.jpg",
      industry: "Design",
      location: "New York, NY",
      employeesCount: 45,
      jobsPosted: 5,
      status: "Active",
      joinedDate: "2023-02-20"
    },
    {
      id: 3,
      name: "DataSystems Ltd.",
      logo: "https://randomuser.me/api/portraits/men/3.jpg",
      industry: "Data Analytics",
      location: "Boston, MA",
      employeesCount: 120,
      jobsPosted: 8,
      status: "Pending",
      joinedDate: "2023-03-10"
    },
    {
      id: 4,
      name: "CloudTech Solutions",
      logo: "https://randomuser.me/api/portraits/men/4.jpg",
      industry: "Cloud Services",
      location: "Austin, TX",
      employeesCount: 85,
      jobsPosted: 6,
      status: "Active",
      joinedDate: "2023-02-05"
    },
    {
      id: 5,
      name: "HealthPlus",
      logo: "https://randomuser.me/api/portraits/men/5.jpg",
      industry: "Healthcare",
      location: "Chicago, IL",
      employeesCount: 320,
      jobsPosted: 15,
      status: "Suspended",
      joinedDate: "2023-01-25"
    },
  ];

  return (
    <>
      <PageMeta
        title="Companies | Empedia Admin"
        description="Manage company accounts in the Empedia platform"
      />
      <PageBreadcrumb pageTitle="Companies" />
      
      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Companies</h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Manage all company accounts and their information.
            </p>
          </div>
          <Button
            as={Link}
            to="/users/companies/add"
            size="md"
            startIcon={<span className="text-lg">+</span>}
          >
            Add New Company
          </Button>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center items-center p-4 w-full">
            <div className="animate-spin rounded-full border-4 border-gray-200 border-t-blue-600 w-8 h-8"></div>
          </div>
        ) : (
          <CompaniesTable companies={sampleCompanies} isLoading={isLoading} />
        )}
      </div>
    </>
  );
}