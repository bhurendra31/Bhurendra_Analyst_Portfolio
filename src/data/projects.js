import powerbi from "../assets/projects/mycart-powerbi.jpeg";
import tableau from "../assets/projects/mycart-tableau.jpeg";
import python from "../assets/projects/python.jpeg";
import sql from "../assets/projects/sql.jpeg";
import excel from "../assets/projects/excel.jpeg";

export const projects = [
  {
    title: "MyCart Sales Dashboard",
    image: powerbi,
    tech: ["Power BI", "DAX", "Power Query"],
    description:
      "Designed an interactive dashboard to analyze revenue, profit, category performance, and monthly sales trends.",
    insights:
      "Identified top-performing categories and monthly revenue trends for better business decisions.",
    github: "https://github.com/yourusername/project",
    demo: "#",
  },
  {
    title: "Sales Performance Dashboard",
    image: tableau,
    tech: ["Tableau"],
    description:
      "Built an interactive Tableau dashboard with KPIs and sales trends.",
    insights:
      "Highlighted regional performance and product-wise sales growth.",
    github: "https://github.com/bhurendra31/project",
    demo: "https://public.tableau.com/app/profile/bhurendra.kumar.sah/viz/Firstdashboard_17841124653440/Dashboard1/",
  },
  {
    title: "Python EDA",
    image: python,
    tech: ["Python", "Pandas", "NumPy"],
    description:
      "Performed exploratory data analysis and data cleaning on sales data.",
    insights:
      "Detected missing values, outliers, and customer purchasing patterns.",
    github: "https://github.com/bhurendra31/project",
    demo: "#",
  },
  {
    title: "SQL Sales Analysis",
    image: sql,
    tech: ["SQL", "MySQL"],
    description:
      "Analyzed customer and sales datasets using SQL queries.",
    insights:
      "Created business reports using joins, aggregations, and window functions.",
    github: "https://github.com/bhurendra31/project",
    demo: "#",
  },
  {
    title: "Excel Dashboard",
    image: excel,
    tech: ["Excel"],
    description:
      "Created an interactive Excel dashboard with Pivot Tables and Charts.",
    insights:
      "Automated reporting and visualized monthly sales performance.",
    github: "https://github.com/bhurendra31/project",
    demo: "#",
  },
];