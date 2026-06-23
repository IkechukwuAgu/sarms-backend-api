const searchItems = (
  data,
  searchTerm,
  field
) => {
  if (!searchTerm) return data;

  return data.filter((item) =>
    item[field]
      .toLowerCase()
      .includes(
        searchTerm.toLowerCase()
      )
  );
};

module.exports = searchItems;