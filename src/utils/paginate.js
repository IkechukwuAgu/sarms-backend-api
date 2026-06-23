const paginate = (data, page = 1, limit = 10) => {
  page = Number(page);
  limit = Number(limit);

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  const paginatedData = data.slice(
    startIndex,
    endIndex
  );

  return {
    page,
    limit,
    total: data.length,
    totalPages: Math.ceil(data.length / limit),
    data: paginatedData,
  };
};

module.exports = paginate;