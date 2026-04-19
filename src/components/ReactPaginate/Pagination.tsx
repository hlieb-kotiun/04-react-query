import type { ComponentType } from "react";
import css from "./Pagination.module.css";
import ReactPaginatedModule from "react-paginate";
import type { ReactPaginateProps } from "react-paginate";

type ModuleWithTypes<T> = { default: T };

const ReactPaginate = (
  ReactPaginatedModule as unknown as ModuleWithTypes<
    ComponentType<ReactPaginateProps>
  >
).default;

interface PaginationProps {
  pageCount: number;
  forcePage: number;
  onPageChange(page: number): void;
}

const Pagination = ({
  forcePage,
  onPageChange,
  pageCount,
}: PaginationProps) => {
  return (
    <>
      <ReactPaginate
        pageCount={pageCount}
        pageRangeDisplayed={5}
        marginPagesDisplayed={1}
        onPageChange={({ selected }) => onPageChange(selected + 1)}
        forcePage={forcePage - 1}
        containerClassName={css.pagination}
        activeClassName={css.active}
        nextLabel="→"
        previousLabel="←"
      />
    </>
  );
};
export default Pagination;
