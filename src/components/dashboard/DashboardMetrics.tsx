/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import Badge from "../ui/badge/Badge";
import { Link } from "react-router";
import { BoxIcon, CalenderIcon, GroupIcon, DocsIcon, UserIcon } from "../../icons";

// Define types for the API response
type MetricBadge = {
  text: string;
  color: string;
};

type MetricTrend = {
  value: number;
  direction: "up" | "down";
};

type Metric = {
  id: string;
  title: string;
  value: number;
  icon: string;
  link?: string;
  suffix?: string;
  badge?: MetricBadge;
  trend?: MetricTrend;
  isClickable: boolean;
};

type DashboardMetricsResponse = {
  status: string;
  data: {
    metrics: Metric[];
  };
};

const DashboardMetrics = () => {
  const [metricsData, setMetricsData] = useState<Metric[]>([]);
  
  useEffect(() => {
    // Mock API response - in a real app, this would be a fetch call
    const mockApiResponse: DashboardMetricsResponse = {
      status: "success",
      data: {
        metrics: [
          {
            id: "active_positions",
            title: "Active Positions",
            value: 24,
            icon: "box",
            link: "/jobs",
            isClickable: true
          },
          {
            id: "open_internships",
            title: "Open Internships",
            value: 18,
            icon: "calendar",
            link: "/internships",
            isClickable: true
          },
          {
            id: "new_applications",
            title: "New Applications",
            value: 12,
            icon: "group",
            badge: {
              text: "24h",
              color: "primary"
            },
            isClickable: false
          },
          {
            id: "course_enrollments",
            title: "Course Enrollments",
            value: 8,
            icon: "docs",
            suffix: "today",
            isClickable: false
          },
          {
            id: "mentor_bookings",
            title: "Mentor Bookings",
            value: 5,
            icon: "group",
            suffix: "today",
            isClickable: false
          },
          {
            id: "pending_payouts",
            title: "Pending Payouts",
            value: 3,
            icon: "box",
            isClickable: false
          },
          {
            id: "active_users",
            title: "Active Users",
            value: 1243,
            icon: "user",
            trend: {
              value: 12,
              direction: "up"
            },
            isClickable: false
          }
        ]
      }
    };

    // Log the expected API response format to console
    console.log("API GET /api/dashboard/metrics response:", mockApiResponse);
    
    // Set the metrics data from the API response
    setMetricsData(mockApiResponse.data.metrics);
  }, []);

  // Function to render the appropriate icon based on the icon name
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "box":
        return <BoxIcon className="text-gray-800 size-5 dark:text-white/90" />;
      case "calendar":
        return <CalenderIcon className="text-gray-800 size-5 dark:text-white/90" />;
      case "group":
        return <GroupIcon className="text-gray-800 size-5 dark:text-white/90" />;
      case "docs":
        return <DocsIcon className="text-gray-800 size-5 dark:text-white/90" />;
      case "user":
        return <UserIcon className="text-gray-800 size-5 dark:text-white/90" />;
      default:
        return <BoxIcon className="text-gray-800 size-5 dark:text-white/90" />;
    }
  };

  // Function to render trend indicator
  const renderTrend = (trend?: MetricTrend) => {
    if (!trend) return null;
    
    return (
      <span className={`text-xs font-medium ml-1 ${trend.direction === 'up' ? 'text-success-500' : 'text-error-500'}`}>
        {trend.direction === 'up' ? '+' : '-'}{trend.value}%
      </span>
    );
  };

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 md:gap-6">
      {metricsData.map((metric) => (
        renderMetricCard(metric)
      ))}
    </div>
  );

  // Function to render a metric card
  function renderMetricCard(metric: Metric) {
    const cardContent = (
      <>
        <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-xl dark:bg-gray-800">
          {renderIcon(metric.icon)}
        </div>

        <div className="mt-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {metric.title}
            </span>
            {metric.badge && (
              <Badge color={metric.badge.color as any} size="sm">{metric.badge.text}</Badge>
            )}
          </div>
          <h4 className="mt-1 font-bold text-gray-800 text-title-sm dark:text-white/90">
            {metric.value.toLocaleString()}
            {metric.suffix && (
              <span className="text-xs text-gray-500 font-normal ml-1">{metric.suffix}</span>
            )}
            {renderTrend(metric.trend)}
          </h4>
        </div>
      </>
    );

    const cardClasses = "rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03] hover:shadow-sm transition-shadow";

    return metric.isClickable && metric.link ? (
      <Link key={metric.id} to={metric.link} className={cardClasses}>
        {cardContent}
      </Link>
    ) : (
      <div key={metric.id} className={cardClasses}>
        {cardContent}
      </div>
    );
  }
};

export default DashboardMetrics;