import CategoryCard from "./CategoryCard.jsx";
import { projectCategories } from "../../utils/content.js";

export default function CategoryGrid() {
  return (
    <div className="category-grid">
      {projectCategories.map((category) => (
        <CategoryCard key={category.title} {...category} />
      ))}
    </div>
  );
}
