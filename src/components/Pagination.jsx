import React, { memo, useCallback } from "react";

const Pagination = memo(
  ({ currentPage, totalItems, itemsPerPage, onPageChange }) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    const handlePageChange = useCallback(
      (page) => {
        if (page >= 1 && page <= totalPages && page !== currentPage) {
          onPageChange(page);
        }
      },
      [currentPage, totalPages, onPageChange]
    );

    // Don't render pagination if there's only one page or less
    if (totalPages <= 1) return null;

    const renderPageNumbers = () => {
      const pages = [];
      const maxVisiblePages = 5;
      let startPage = Math.max(
        1,
        currentPage - Math.floor(maxVisiblePages / 2)
      );
      let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

      // Adjust startPage if we're near the end
      if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
      }

      // Previous button
      pages.push(
        <button
          key="prev"
          className={`pagination-btn ${currentPage === 1 ? "disabled" : ""}`}
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >
          ‹
        </button>
      );

      // First page and ellipsis
      if (startPage > 1) {
        pages.push(
          <button
            key={1}
            className="pagination-btn"
            onClick={() => handlePageChange(1)}
          >
            1
          </button>
        );
        if (startPage > 2) {
          pages.push(
            <span key="ellipsis-start" className="pagination-ellipsis">
              ...
            </span>
          );
        }
      }

      // Page numbers
      for (let i = startPage; i <= endPage; i++) {
        pages.push(
          <button
            key={i}
            className={`pagination-btn ${i === currentPage ? "active" : ""}`}
            onClick={() => handlePageChange(i)}
          >
            {i}
          </button>
        );
      }

      // Last page and ellipsis
      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          pages.push(
            <span key="ellipsis-end" className="pagination-ellipsis">
              ...
            </span>
          );
        }
        pages.push(
          <button
            key={totalPages}
            className="pagination-btn"
            onClick={() => handlePageChange(totalPages)}
          >
            {totalPages}
          </button>
        );
      }

      // Next button
      pages.push(
        <button
          key="next"
          className={`pagination-btn ${
            currentPage === totalPages ? "disabled" : ""
          }`}
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          ›
        </button>
      );

      return pages;
    };

    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);

    return (
      <div className="pagination-container">
        <div className="pagination-info">
          Showing {startItem}-{endItem} of {totalItems} users
        </div>
        <div className="pagination">{renderPageNumbers()}</div>
      </div>
    );
  }
);

Pagination.displayName = "Pagination";

export default Pagination;
