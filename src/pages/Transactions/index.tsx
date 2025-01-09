import { map } from "lodash";
import { useState, useEffect, ChangeEvent } from "react";
import { FormInput, FormSelect } from "@/components/Base/Form";
import Lucide from "@/components/Base/Lucide";
import Table from "@/components/Base/Table";
import { useDispatch, useSelector } from 'react-redux';
import { ThunkDispatch } from "@reduxjs/toolkit";
import { transactionList } from "@/stores/transactions/actions";
import { RootState } from "@/stores/store";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { FiEye  } from "react-icons/fi";


interface TransactionInterface {
  name: string,
  phone: string,
  email: string,
  amount: string,
  invoice_number: string,
}

function Main() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(10);
  const [search, setSearch] = useState<string>("");
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();
  const transactionListData: TransactionInterface[] = useSelector((state: RootState) => (state.transaction?.transactionData != undefined) ? state.transaction?.transactionData?.data : []);
  const totalItems = useSelector((state: RootState) => (state.transaction?.transactionData != undefined) ? state.transaction?.transactionData?.count : 0)
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Handle page change
  const handlePageChange = (page: number) => {
    // alert(page)
    setCurrentPage(page);
  };

  const getPageNumbers = () => {
    const maxPageLinks = 3;
    const pageNumbers = [];
    let startPage = Math.max(1, currentPage - Math.floor(maxPageLinks / 2));
    let endPage = Math.min(totalPages, startPage + maxPageLinks - 1);
    if (endPage - startPage + 1 < maxPageLinks) {
      if (currentPage < Math.ceil(maxPageLinks / 2)) {
        endPage = Math.min(totalPages, maxPageLinks);
      } else {
        startPage = Math.max(1, totalPages - maxPageLinks + 1);
      }
    }
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }
    return pageNumbers;
  };

  useEffect(() => {
    dispatch(transactionList(currentPage, itemsPerPage, search))
  }, [currentPage, itemsPerPage, search])

  const handleSelectChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setItemsPerPage(parseInt(event.target.value, 10));
  };
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  return (
    <>
      <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
        <h2 className="mr-auto text-base font-medium">
          Payment Transactions
        </h2>
      </div>
      <div className="flex flex-wrap justify-between col-span-12 mt-2 mr-5 ml-5 intro-y sm:flex-nowrap">
        <FormSelect className="w-20 mt-3 !box sm:mt-0"
          value={itemsPerPage}
          onChange={handleSelectChange}
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={35}>35</option>
          <option value={50}>50</option>
        </FormSelect>

        <div className="w-full mt-3 sm:w-auto sm:mt-0 sm:ml-auto md:ml-0">
          <div className="relative w-56 text-slate-500">
            <FormInput
              type="text"
              className="w-56 pr-10 !box"
              placeholder="Search..."
              value={search}
              onChange={handleInputChange}
            />
            <Lucide
              icon="Search"
              className="absolute inset-y-0 right-0 w-4 h-4 my-auto mr-3"
            />
          </div>
        </div>
      </div>
      {/* BEGIN: Data List */}
      <div className="col-span-12 overflow-auto intro-y lg:overflow-visible">
        <Table className="border-spacing-y-[10px] border-separate -mt-2">
          <Table.Thead>
            <Table.Tr>
              <Table.Th className="border-b-0 whitespace-nowrap">
                Sr. No.
              </Table.Th>
              <Table.Th className="border-b-0 whitespace-nowrap">
                Name
              </Table.Th>
              <Table.Th className="border-b-0 whitespace-nowrap">
                Phone
              </Table.Th>
              <Table.Th className="border-b-0 whitespace-nowrap">
                Email
              </Table.Th>
              <Table.Th className="border-b-0 whitespace-nowrap">
                Amount
              </Table.Th>
              <Table.Th className="border-b-0 whitespace-nowrap">
                Invoice Number
              </Table.Th>
              <Table.Th className="text-center border-b-0 whitespace-nowrap">
                ACTIONS
              </Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {map(transactionListData, (item, index) => (
              <Table.Tr key={index} className="intro-x">
                <Table.Td className="box w-10 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                  {(currentPage - 1 * 0) + index}
                </Table.Td>
                <Table.Td className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                  {item.name}
                </Table.Td>
                <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                  {item.phone}
                </Table.Td>
                <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                  {item.email}
                </Table.Td>
                <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                  {item.amount}
                </Table.Td>
                <Table.Td className="box rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600">
                  {item.invoice_number}
                </Table.Td>
                <Table.Td
                  className={clsx([
                    "box w-56 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600",
                    "before:absolute before:inset-y-0 before:left-0 before:my-auto before:block before:h-8 before:w-px before:bg-slate-200 before:dark:bg-darkmode-400",
                  ])}
                >
                  <div className="flex items-center justify-center">
                    <Link className="flex items-center mr-3" to="/transaction-view" state={item}>
                      {/* <Lucide icon="CheckSquare" className="w-4 h-4 mr-1" /> */}
                      <FiEye  color="text-primary" />
                    </Link>
                  </div>
                </Table.Td>
              </Table.Tr>
            ))}
            {Array.isArray(transactionListData) && transactionListData.length === 0 && (
              <Table.Tr className="intro-x">
                <Table.Td
                  className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600"
                  colSpan={6}
                >
                  <div className="flex justify-center">
                    {'Data Not Found......'}
                  </div>
                </Table.Td>
              </Table.Tr>
            )}
            {!Array.isArray(transactionListData) && (
              <Table.Tr className="intro-x">
                <Table.Td
                  className="box w-40 rounded-l-none rounded-r-none border-x-0 shadow-[5px_3px_5px_#00000005] first:rounded-l-[0.6rem] first:border-l last:rounded-r-[0.6rem] last:border-r dark:bg-darkmode-600"
                  colSpan={6}
                >
                  <div className="flex justify-center">
                    {'Data Not Found......'}
                  </div>
                </Table.Td>
              </Table.Tr>
            )}
          </Table.Tbody>
        </Table>
      </div>
      {/* END: Data List */}
      {/* BEGIN: Pagination */}
      <div className="flex justify-end">
        <div className="flex flex-wrap  items-center col-span-12 intro-y sm:flex-row sm:flex-nowrap">
          <div className="pagination">
            {/* Previous page button */}
            <button
              className="pagination-button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <Lucide icon="ChevronLeft" className="w-4 h-4" />
            </button>

            {/* Page numbers with ellipsis */}
            {currentPage > 1 && <span className="pagination-ellipsis">...</span>}
            {getPageNumbers().map((page) => (
              <button
                key={page}
                className={`pagination-button ${currentPage === page ? 'active' : ''}`}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            ))}
            {currentPage < totalPages && <span className="pagination-ellipsis">...</span>}

            {/* Next page button */}
            <button
              className="pagination-button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              <Lucide icon="ChevronRight" className="w-4 h-4 " />
            </button>
          </div>
        </div>
      </div>
      {/* END: Pagination */}
    </>
  );
}

export default Main;
