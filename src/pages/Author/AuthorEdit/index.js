import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { PreviewComponent, Preview, } from "@/components/Base/PreviewComponent";
import { FormLabel, FormInput, FormSelect, FormTextarea, } from "@/components/Base/Form";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { useForm } from "react-hook-form";
import clsx from "clsx";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "react-image-upload/dist/index.css";
import API_BASE_URL from "@/stores/constant";
import { toastSuccess, toastFailed } from "@/stores/services/toats";
import { useState, useEffect } from "react";
import "@/styles/custom.css";
function Main() {
    const navigate = useNavigate();
    const [journalData, setJournalData] = useState([]);
    const location = useLocation();
    const authorEditData = location.state;
    const [authorList, setAuthorList] = useState([]);
    const [authorAffiliationData, setAuthorAffiliationData] = useState();
    const journal = journalData.find(j => j.uuid === authorEditData.journal_uuid);
    const country = ["Afghanistan", "Albania", "Algeria", "American Samoa", "Andorra", "Angola", "Anguilla", "Antarctica", "Antigua and Barbuda", "Argentina", "Armenia", "Aruba", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bermuda", "Bhutan", "Bolivia", "Bosnia and Herzegowina", "Botswana", "Bouvet Island", "Brazil", "British Indian Ocean Territory", "Brunei Darussalam", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon", "Canada", "Cape Verde", "Cayman Islands", "Central African Republic", "Chad", "Chile", "China", "Christmas Island", "Cocos (Keeling) Islands", "Colombia", "Comoros", "Congo", "Congo, the Democratic Republic of the", "Cook Islands", "Costa Rica", "Cote d'Ivoire", "Croatia (Hrvatska)", "Cuba", "Cyprus", "Czech Republic", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "East Timor", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Ethiopia", "Falkland Islands (Malvinas)", "Faroe Islands", "Fiji", "Finland", "France", "France Metropolitan", "French Guiana", "French Polynesia", "French Southern Territories", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Gibraltar", "Greece", "Greenland", "Grenada", "Guadeloupe", "Guam", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Heard and Mc Donald Islands", "Holy See (Vatican City State)", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indonesia", "Iran (Islamic Republic of)", "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Korea, Democratic People's Republic of", "Korea, Republic of", "Kuwait", "Kyrgyzstan", "Lao, People's Democratic Republic", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libyan Arab Jamahiriya", "Liechtenstein", "Lithuania", "Luxembourg", "Macau", "Macedonia, The Former Yugoslav Republic of", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Martinique", "Mauritania", "Mauritius", "Mayotte", "Mexico", "Micronesia, Federated States of", "Moldova, Republic of", "Monaco", "Mongolia", "Montserrat", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "Netherlands Antilles", "New Caledonia", "New Zealand", "Nicaragua", "Niger", "Nigeria", "Niue", "Norfolk Island", "Northern Mariana Islands", "Norway", "Oman", "Pakistan", "Palau", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Pitcairn", "Poland", "Portugal", "Puerto Rico", "Qatar", "Reunion", "Romania", "Russian Federation", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Seychelles", "Sierra Leone", "Singapore", "Slovakia (Slovak Republic)", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Georgia and the South Sandwich Islands", "Spain", "Sri Lanka", "St. Helena", "St. Pierre and Miquelon", "Sudan", "Suriname", "Svalbard and Jan Mayen Islands", "Swaziland", "Sweden", "Switzerland", "Syrian Arab Republic", "Taiwan, Province of China", "Tajikistan", "Tanzania, United Republic of", "Thailand", "Togo", "Tokelau", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Turks and Caicos Islands", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "United States Minor Outlying Islands", "Uruguay", "Uzbekistan", "Vanuatu", "Venezuela", "Vietnam", "Virgin Islands (British)", "Virgin Islands (U.S.)", "Wallis and Futuna Islands", "Western Sahara", "Yemen", "Yugoslavia", "Zambia", "Zimbabwe"];
    const selectedAuthorAffliation = (uuid) => {
        const foundObject = authorList.find(item => item.uuid === uuid);
        if (foundObject) {
            setAuthorAffiliationData(foundObject);
            setValue("qualification", foundObject.qualification);
            setValue("designation", foundObject.designation);
            setValue("department", foundObject.department);
            setValue("institue_college", foundObject.institue_college);
            setValue("university_name_1", foundObject.university_name_1);
            setValue("university_name_2", foundObject.university_name_2);
            setValue("other_information_regular_author", foundObject.other_information_regular_author);
            setValue("other_information_corresponding_author", foundObject.other_information_corresponding_author);
            setValue("country", foundObject.country);
            setValue("author_type", foundObject.author_type);
            setValue("telephone", foundObject.telephone);
            setValue("fax", foundObject.fax);
            setValue("email_1", foundObject.email_1);
            setValue("email_2", foundObject.email_2);
            setValue("is_equal_cotributor", foundObject.is_equal_cotributor);
        }
    };
    const authorListData = async () => {
        try {
            const accessToken = localStorage.getItem('accessToken');
            const response = await fetch(`${API_BASE_URL}/admin/authorListByArticle/${authorEditData.article_uuid}`, {
                method: 'GET',
                headers: {
                    'authorization': `Bearer ${accessToken}`
                }
            });
            if (!response.ok) {
                const errorMessage = await response.text();
                throw new Error(JSON.parse(errorMessage).message);
            }
            const data = await response.json();
            setAuthorList(data?.data);
        }
        catch (error) {
            toastFailed(error.message);
        }
    };
    useEffect(() => {
        const journalList = async () => {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/journal/dropdownList`, {
                    method: 'GET',
                    headers: {
                        'authorization': `Bearer ${accessToken}`
                    }
                });
                if (!response.ok) {
                    const errorMessage = await response.text();
                    throw new Error(JSON.parse(errorMessage).message);
                }
                const data = await response.json();
                setJournalData(data?.data);
            }
            catch (error) {
                toastFailed(error.message);
            }
        };
        journalList();
        authorListData();
    }, []);
    const schema = yup
        .object({
        journal_uuid: yup.string().required('Journal  is required').default(authorEditData.journal_uuid),
        article_uuid: yup.string().required('Article is required').default(authorEditData.article_uuid),
        author_name: yup.string().required('Author name  is required'),
        author_affiliation_equal_to: yup.string().required('Author Affiliation Equal to'),
        qualification: yup.string().required("Qualification is required."),
        department: yup.string().required("Department is required."),
        designation: yup.string().required("Desognation is required."),
        institue_college: yup.string().required("Institue college is required."),
        university_name_1: yup.string().required("University name-1 is required."),
        university_name_2: yup.string().required("University name-2 is required."),
        other_information_regular_author: yup.string().notRequired(),
        other_information_corresponding_author: yup.string().notRequired(),
        country: yup.string().required("Country is required."),
        author_type: yup.string().required("Author type is required."),
        telephone: yup.string().required("Telephone is required."),
        fax: yup.string().required("Fax is required."),
        email_1: yup.string().email("Enter a valid Email-1").required("Email-1 is required."),
        email_2: yup.string().email("Enter a valid Email-2").required("Email-2 is required."),
        is_equal_cotributor: yup.string().required("Is Equal Cotributor is required.")
    })
        .required();
    const { register, handleSubmit, trigger, setValue, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
        defaultValues: {
            author_name: authorEditData.author_name,
            author_affiliation_equal_to: authorEditData.author_affiliation_equal_to,
            qualification: authorEditData.qualification,
            department: authorEditData.department,
            designation: authorEditData.designation,
            institue_college: authorEditData.institue_college,
            university_name_1: authorEditData.university_name_1,
            university_name_2: authorEditData.university_name_2,
            other_information_regular_author: authorEditData.other_information_regular_author,
            other_information_corresponding_author: authorEditData.other_information_corresponding_author,
            country: authorEditData.country,
            author_type: authorEditData.author_type,
            telephone: authorEditData.telephone,
            fax: authorEditData.fax,
            email_1: authorEditData.email_1,
            email_2: authorEditData.email_2,
            is_equal_cotributor: authorEditData.is_equal_cotributor
        }
    });
    const onSubmit = async (payload) => {
        const result = await trigger();
        if (payload.author_type === 'regular') {
            if (payload.other_information_regular_author === "" || payload.other_information_regular_author === undefined) {
                toastFailed("Other information of regular author is required.");
                return false;
            }
        }
        if (payload.author_type === 'corresponding') {
            if (payload.other_information_corresponding_author === "" || payload.other_information_corresponding_author === undefined) {
                toastFailed("Other information of corresponding author is required.");
                return false;
            }
        }
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/AuthorUpdate/${authorEditData.uuid}`, {
                    method: 'PUT',
                    body: JSON.stringify(payload),
                    headers: {
                        'Content-Type': 'application/json',
                        'authorization': `Bearer ${accessToken}`
                    }
                });
                if (!response.ok) {
                    const errorMessage = await response.text();
                    throw new Error(JSON.parse(errorMessage).message);
                }
                const data = await response.json();
                toastSuccess(data?.message);
                navigate("/author-list", { state: authorEditData });
            }
            catch (error) {
                toastFailed(error.message);
            }
        }
    };
    return (_jsx(_Fragment, { children: _jsx(PreviewComponent, { className: "intro-y box", children: _jsxs(_Fragment, { children: [_jsxs("div", { className: "flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400", children: [_jsxs("h2", { className: "mr-auto text-base font-medium", children: ["Author Information Edit", _jsx("br", {}), _jsxs("small", { children: [_jsx("b", { children: "Journal Name" }), _jsx("br", {}), _jsx("span", { style: { color: "green" }, children: journal?.journal_name })] })] }), _jsx(Link, { to: "/author-list", state: { journal_uuid: authorEditData.journal_uuid, article_uuid: authorEditData.article_uuid }, children: _jsx(Button, { variant: "primary", children: _jsx(Lucide, { icon: "CornerUpLeft" }) }) })] }), _jsx("div", { className: "p-5", children: _jsx(Preview, { children: _jsxs("form", { className: "validate-form", onSubmit: handleSubmit(onSubmit), children: [_jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-12", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "author_name", className: "flex flex-col w-full sm:flex-row", children: ["Author Name", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("author_name"), id: "author_name", type: "text", name: "author_name", className: clsx({
                                                                "border-danger": errors.author_name,
                                                            }), placeholder: "Enter Author Name" }), errors.author_name && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.author_name.message === "string" &&
                                                                errors.author_name.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-12", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Auhtor Affiliation Equals to: ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("author_affiliation_equal_to"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.author_affiliation_equal_to,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", defaultValue: authorEditData.author_affiliation_equal_to, onChange: (event) => {
                                                                if (event.target.value != "") {
                                                                    selectedAuthorAffliation(event.target.value);
                                                                }
                                                                setValue("author_affiliation_equal_to", event.target.value);
                                                            }, children: [_jsx("option", { value: "", children: "--Select Affiliation--" }), _jsx("option", { value: "Still Not Added", children: "Still Not Added" }), authorList.map((item) => (_jsx("option", { value: item.uuid, children: item.author_name }, item.uuid)))] }), errors.author_affiliation_equal_to && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.author_affiliation_equal_to.message === "string" &&
                                                                errors.author_affiliation_equal_to.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "qualification", className: "flex flex-col w-full sm:flex-row", children: ["Qualification", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("qualification"), id: "qualification", type: "text", name: "qualification", className: clsx({
                                                                "border-danger": errors.qualification,
                                                            }), placeholder: "Enter Qualification" }), errors.qualification && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.qualification.message === "string" &&
                                                                errors.qualification.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "first_name", className: "flex flex-col w-full sm:flex-row", children: ["Designation", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("designation"), id: "first_name", type: "text", name: "designation", className: clsx({
                                                                "border-danger": errors.designation,
                                                            }), placeholder: "Enter Designation" }), errors.designation && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.designation.message === "string" &&
                                                                errors.designation.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "department", className: "flex flex-col w-full sm:flex-row", children: ["Department", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("department"), id: "first_name", type: "text", name: "department", className: clsx({
                                                                "border-danger": errors.department,
                                                            }), placeholder: "Enter Department" }), errors.department && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.department.message === "string" &&
                                                                errors.department.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "institue_college", className: "flex flex-col w-full sm:flex-row", children: ["Institue/College", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("institue_college"), id: "institue_college", type: "text", name: "institue_college", className: clsx({
                                                                "border-danger": errors.institue_college,
                                                            }), placeholder: "Enter Institue/College" }), errors.institue_college && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.institue_college.message === "string" &&
                                                                errors.institue_college.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "university_name_1", className: "flex flex-col w-full sm:flex-row", children: ["University Name -1", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("university_name_1"), id: "university_name_1", type: "text", name: "university_name_1", className: clsx({
                                                                "border-danger": errors.university_name_1,
                                                            }), placeholder: "Enter University Name-1" }), errors.university_name_1 && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.university_name_1.message === "string" &&
                                                                errors.university_name_1.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "university_name_2", className: "flex flex-col w-full sm:flex-row", children: ["University Name -2", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("university_name_2"), id: "university_name_2", type: "text", name: "university_name_2", className: clsx({
                                                                "border-danger": errors.university_name_2,
                                                            }), placeholder: "Enter University Name-2" }), errors.university_name_2 && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.university_name_2.message === "string" &&
                                                                errors.university_name_2.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "other_information_regular_author", className: "flex flex-col w-full sm:flex-row", children: ["Other Information Of Regular Author:", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormTextarea, { ...register("other_information_regular_author"), id: "other_information_regular_author", name: "other_information_regular_author", className: clsx({
                                                                "border-danger": errors.other_information_regular_author,
                                                            }), placeholder: "Enter Other Information Of Regular Author" }), errors.other_information_regular_author && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.other_information_regular_author.message === "string" &&
                                                                errors.other_information_regular_author.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "other_information_corresponding_author", className: "flex flex-col w-full sm:flex-row", children: ["Other Information Of Corresponding Author:", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormTextarea, { ...register("other_information_corresponding_author"), id: "other_information_corresponding_author", name: "other_information_corresponding_author", className: clsx({
                                                                "border-danger": errors.other_information_corresponding_author,
                                                            }), placeholder: "Enter Other Information Of Corresponding Author" }), errors.other_information_corresponding_author && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.other_information_corresponding_author.message === "string" &&
                                                                errors.other_information_corresponding_author.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Country ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("country"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.country,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", defaultValue: authorEditData.country, onChange: (event) => {
                                                                setValue("country", event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Country" }), country.map((item) => (_jsx("option", { value: item, children: item }, item)))] }), errors.country && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.country.message === "string" &&
                                                                errors.country.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Author Type ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("author_type"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.author_type,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", defaultValue: authorEditData.author_type, onChange: (event) => {
                                                                setValue("author_type", event.target.value);
                                                            }, children: [_jsx("option", { children: "Select Author Type" }), _jsx("option", { value: "regular", children: "Regular" }), _jsx("option", { value: "corresponding", children: "Corresponding" })] }), errors.author_type && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.author_type.message === "string" &&
                                                                errors.author_type.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "first_name", className: "flex flex-col w-full sm:flex-row", children: ["Telephone", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("telephone"), id: "first_name", type: "text", name: "telephone", className: clsx({
                                                                "border-danger": errors.telephone,
                                                            }), placeholder: "" }), errors.telephone && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.telephone.message === "string" &&
                                                                errors.telephone.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "first_name", className: "flex flex-col w-full sm:flex-row", children: ["Fax", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("fax"), id: "first_name", type: "text", name: "fax", className: clsx({
                                                                "border-danger": errors.fax,
                                                            }), placeholder: "" }), errors.fax && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.fax.message === "string" &&
                                                                errors.fax.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "first_name", className: "flex flex-col w-full sm:flex-row", children: ["Email-1", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("email_1"), id: "first_name", type: "email", name: "email_1", className: clsx({
                                                                "border-danger": errors.email_1,
                                                            }), placeholder: "" }), errors.email_1 && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.email_1.message === "string" &&
                                                                errors.email_1.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form", children: [_jsxs(FormLabel, { htmlFor: "first_name", className: "flex flex-col w-full sm:flex-row", children: ["Email-2", _jsx("span", { className: "text-danger", children: "*" })] }), _jsx(FormInput, { ...register("email_2"), id: "first_name", type: "email", name: "email_2", className: clsx({
                                                                "border-danger": errors.email_2,
                                                            }), placeholder: "" }), errors.email_2 && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.email_2.message === "string" &&
                                                                errors.email_2.message }))] }) }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsxs("div", { className: "input-form lg:col-span-6", children: [_jsxs(FormLabel, { htmlFor: "validation-form-1", className: "flex flex-col w-full sm:flex-row", children: ["Is Equal Contributor ", _jsx("span", { className: "text-danger", children: "*" })] }), _jsxs(FormSelect, { ...register("is_equal_cotributor"), formSelectSize: "sm", className: clsx({
                                                                "sm": "mt-2 mr-2",
                                                                "border-danger": errors.is_equal_cotributor,
                                                            }), "aria-label": ".form-select-lg example", id: "validation-form-1", onChange: (event) => {
                                                                setValue("is_equal_cotributor", event.target.value);
                                                            }, children: [_jsx("option", { value: "no", children: "No" }), _jsx("option", { value: "yes", children: "Yes" })] }), errors.is_equal_cotributor && (_jsx("div", { className: "mt-2 text-danger", children: typeof errors.is_equal_cotributor.message === "string" &&
                                                                errors.is_equal_cotributor.message }))] }) })] }), _jsxs("div", { className: "grid grid-cols-12 gap-6 mt-5", children: [_jsx("div", { className: "col-span-12 intro-y lg:col-span-6" }), _jsx("div", { className: "col-span-12 intro-y lg:col-span-6", children: _jsx(Button, { variant: "primary", type: "submit", className: "mt-5", children: "Submit" }) })] })] }) }) })] }) }) }));
}
export default Main;
