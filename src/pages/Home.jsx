import { useState, useEffect } from "react";
import { fetchRecipes } from "../utils/api";
import RecipeCard from "../components/RecipeCard";
import "./Home.css";
import Loader from "../components/Loader";
import SearchBar from "../components/SearchBar";

const Home = ({ onSelectRecipe }) => {
  const [chickenRecipes, setChickenRecipes] = useState([]);
  const [soupRecipes, setSoupRecipes] = useState([]);
  const [exploreAll, setExploreAll] = useState([]);
  const [visibleCount, setVisibleCount] = useState(15);
  const [loading, setLoading] = useState(true);
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const chicken = await fetchRecipes("chicken");
      setChickenRecipes(chicken.slice(0, 6));
      const soup = await fetchRecipes("soup");
      setSoupRecipes(soup.slice(0, 6));
      const all = await fetchRecipes("a");
      setExploreAll(all);
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleSearch = async (query) => {
    if (query.trim() === "") return;
    setLoading(true);
    const results = await fetchRecipes(query);
    setSearchResults(results);
    setLoading(false);
  };

  const showMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  if (loading) return <Loader />;

  return (
    <div className="home-container">
      <SearchBar onSearch={handleSearch} />

      {searchResults.length > 0 ? (
        <div className="section">
          <h2>Search Results</h2>
          <div className="recipe-grid">
            {searchResults.map((r) => (
              <RecipeCard
                key={r.idMeal}
                recipe={r}
                onSelect={onSelectRecipe}
              />
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="section">
            <h2>Chicken Recipes</h2>
            <div className="recipe-grid">
              {chickenRecipes.map((r) => (
                <RecipeCard
                  key={r.idMeal}
                  recipe={r}
                  onSelect={onSelectRecipe}
                />
              ))}
            </div>
          </div>

          <div className="section">
            <h2>Soup Recipes</h2>
            <div className="recipe-grid">
              {soupRecipes.map((r) => (
                <RecipeCard
                  key={r.idMeal}
                  recipe={r}
                  onSelect={onSelectRecipe}
                />
              ))}
            </div>
          </div>

          <div className="section">
            <h2>Explore All</h2>
            <div className="recipe-grid">
              {exploreAll.slice(0, visibleCount).map((r) => (
                <RecipeCard
                  key={r.idMeal}
                  recipe={r}
                  onSelect={onSelectRecipe}
                />
              ))}
            </div>

            {visibleCount < exploreAll.length && (
              <button onClick={showMore}>Show More</button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Home;