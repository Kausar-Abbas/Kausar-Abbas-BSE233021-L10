function CategoryFilter({
  categories,
  selected,
  onChange
}) {
  return (
    <div className="button-row">

      {categories.map(category => (
        <button
          key={category}
          className={
            selected === category
              ? "selected"
              : "secondary"
          }
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}

    </div>
  );
}

export default CategoryFilter;
