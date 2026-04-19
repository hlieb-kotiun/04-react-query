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
  totalPages: number;
  setPage(page: number): void;
  page: number;
}

const Pagination = ({ totalPages, setPage, page }: PaginationProps) => {
  return (
    <>
      <ReactPaginate
        pageCount={totalPages}
        pageRangeDisplayed={5}
        marginPagesDisplayed={1}
        onPageChange={({ selected }) => setPage(selected + 1)}
        forcePage={page - 1}
        containerClassName={css.pagination}
        activeClassName={css.active}
        nextLabel="→"
        previousLabel="←"
      />
    </>
  );
};
export default Pagination;
