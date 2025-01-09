import React from "react";
import Button from "@/components/Base/Button";
import {
    FormLabel,
    FormInput,
    FormSelect,
} from "@/components/Base/Form";
import { Link, useLocation } from "react-router-dom";
import Lucide from "@/components/Base/Lucide";

function TransactionView() {

    const location = useLocation();
    const TransactionViewData: any = location.state;

    console.log(TransactionViewData, "TransactionViewDataTransactionViewData")

    return (
        <>
            <div className=" flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                <h2 className="mr-auto text-base font-medium">
                    Transaction View
                </h2>
                <Link to="/transaction-list">
                    <Button variant="primary">
                        <Lucide icon="CornerUpLeft" />
                    </Button>
                </Link>
            </div>
            <div className="container mx-auto mt-5">
                <form>
                    <div className="grid grid-cols-12 gap-6">
                        <div className="col-span-12 sm:col-span-6">
                            <FormLabel htmlFor="name_title">Name Title</FormLabel>
                            <FormLabel htmlFor="name">Name</FormLabel>
                            <FormInput
                                type="text"
                                id="name"
                                value={TransactionViewData?.name_title}
                                readOnly
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6">
                            <FormLabel htmlFor="name">Name</FormLabel>
                            <FormInput
                                type="text"
                                id="name"
                                value={TransactionViewData?.name}
                                readOnly
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6">
                            <FormLabel htmlFor="email">Email</FormLabel>
                            <FormInput
                                type="email"
                                id="email"
                                value={TransactionViewData?.email}
                                readOnly
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6">
                            <FormLabel htmlFor="phone">Phone</FormLabel>
                            <FormInput
                                type="text"
                                id="phone"
                                value={TransactionViewData?.phone}
                                readOnly
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6">
                            <FormLabel htmlFor="address">Address</FormLabel>
                            <FormInput
                                type="text"
                                id="address"
                                value={TransactionViewData?.address}
                                readOnly
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6">
                            <FormLabel htmlFor="city">City</FormLabel>
                            <FormInput
                                type="text"
                                id="city"
                                value={TransactionViewData?.city}
                                readOnly
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6">
                            <FormLabel htmlFor="state">State</FormLabel>
                            <FormInput
                                type="text"
                                id="state"
                                value={TransactionViewData?.state}
                                readOnly
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6">
                            <FormLabel htmlFor="zip">Zip Code</FormLabel>
                            <FormInput
                                type="text"
                                id="zip"
                                value={TransactionViewData?.zip}
                                readOnly
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6">
                            <FormLabel htmlFor="country">Country</FormLabel>
                            <FormInput
                                type="text"
                                id="country"
                                value={TransactionViewData?.country}
                                readOnly
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6">
                            <FormLabel htmlFor="currency_code">Currency Code</FormLabel>
                            <FormInput
                                type="text"
                                id="currency_code"
                                value={TransactionViewData?.currency_code}
                                readOnly
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6">
                            <FormLabel htmlFor="invoice_number">Invoice Number</FormLabel>
                            <FormInput
                                type="text"
                                id="invoice_number"
                                value={TransactionViewData?.invoice_number}
                                readOnly
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6">
                            <FormLabel htmlFor="journal_name">Journal Name</FormLabel>
                            <FormInput
                                type="text"
                                id="journal_name"
                                value={TransactionViewData?.journal_name}
                                readOnly
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6">
                            <FormLabel htmlFor="article_title">Article Title</FormLabel>
                            <FormInput
                                type="text"
                                id="article_title"
                                value={TransactionViewData?.article_title}
                                readOnly
                            />
                        </div>

                        <div className="col-span-12 sm:col-span-6">
                            <FormLabel htmlFor="amount">Amount</FormLabel>
                            <FormInput
                                type="number"
                                id="amount"
                                value={TransactionViewData?.amount}
                                readOnly
                            />
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
}

export default TransactionView;
