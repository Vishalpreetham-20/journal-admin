import {
    PreviewComponent,
    Preview,
} from "@/components/Base/PreviewComponent";
import {
    FormLabel,
    FormInput,
    FormSelect,
    FormTextarea,

} from "@/components/Base/Form";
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
import 'react-phone-number-input/style.css'
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css'
import "@/styles/custom.css";


interface AuthorDataInterface {
    _id: string,
    article_uuid: string,
    journal_uuid: string,
    author_name: string,
    author_affiliation_equal_to: string,
    qualification: string,
    department: string,
    designation: string,
    institue_college: string,
    university_name_1: string,
    university_name_2: string,
    other_information_regular_author?: string,
    other_information_corresponding_author?: string,
    country: string,
    author_type: string,
    telephone: string,
    fax: string,
    email_1: string,
    email_2: string,
    is_equal_cotributor: string,
    uuid: string
    is_anchor_id_required_at_affiliation: string
}

interface JournalDataInterface {
    _id: string,
    journal_name: string,
    uuid: string
}
interface FormData {
    journal_uuid?: string;
    article_uuid: string;
    author_name: string;
    author_affiliation_equal_to: string;
    qualification: string;
    department: string;
    designation: string;
    institue_college: string;
    university_name_1: string;
    university_name_2: string;
    other_information_regular_author?: any;
    other_information_corresponding_author?: any;
    country: string;
    author_type: string;
    telephone: string;
    fax: string;
    email_1: string;
    email_2: string;
    is_equal_cotributor: string;
}

interface dataID {
    article_uuid: string,
    journal_uuid: string
}

function Main() {
    const navigate = useNavigate();
    const [journalData, setJournalData] = useState<JournalDataInterface[]>([]);
    const [authorList, setAuthorList] = useState<AuthorDataInterface[]>([]);
    const location = useLocation();
    const dataId: dataID = location.state;
    const [articleUUID, setArticleUUID] = useState(dataId?.article_uuid);
    const [journalUUIDS, setJournalUUIDS] = useState(dataId?.journal_uuid);
    const journal: any = journalData.find(j => j.uuid === journalUUIDS);
    const [authorAffiliationData, setAuthorAffiliationData] = useState<AuthorDataInterface>();

    const [showFull, setShowFull] = useState(false);

    const country = ["Afghanistan", "Albania", "Algeria", "American Samoa", "Andorra", "Angola", "Anguilla", "Antarctica", "Antigua and Barbuda", "Argentina", "Armenia", "Aruba", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bermuda", "Bhutan", "Bolivia", "Bosnia and Herzegowina", "Botswana", "Bouvet Island", "Brazil", "British Indian Ocean Territory", "Brunei Darussalam", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon", "Canada", "Cape Verde", "Cayman Islands", "Central African Republic", "Chad", "Chile", "China", "Christmas Island", "Cocos (Keeling) Islands", "Colombia", "Comoros", "Congo", "Congo, the Democratic Republic of the", "Cook Islands", "Costa Rica", "Cote d'Ivoire", "Croatia (Hrvatska)", "Cuba", "Cyprus", "Czech Republic", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "East Timor", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Ethiopia", "Falkland Islands (Malvinas)", "Faroe Islands", "Fiji", "Finland", "France", "France Metropolitan", "French Guiana", "French Polynesia", "French Southern Territories", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Gibraltar", "Greece", "Greenland", "Grenada", "Guadeloupe", "Guam", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Heard and Mc Donald Islands", "Holy See (Vatican City State)", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indonesia", "Iran (Islamic Republic of)", "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Korea, Democratic People's Republic of", "Korea, Republic of", "Kuwait", "Kyrgyzstan", "Lao, People's Democratic Republic", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libyan Arab Jamahiriya", "Liechtenstein", "Lithuania", "Luxembourg", "Macau", "Macedonia, The Former Yugoslav Republic of", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Martinique", "Mauritania", "Mauritius", "Mayotte", "Mexico", "Micronesia, Federated States of", "Moldova, Republic of", "Monaco", "Mongolia", "Montserrat", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "Netherlands Antilles", "New Caledonia", "New Zealand", "Nicaragua", "Niger", "Nigeria", "Niue", "Norfolk Island", "Northern Mariana Islands", "Norway", "Oman", "Pakistan", "Palau", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Pitcairn", "Poland", "Portugal", "Puerto Rico", "Qatar", "Reunion", "Romania", "Russian Federation", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Seychelles", "Sierra Leone", "Singapore", "Slovakia (Slovak Republic)", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Georgia and the South Sandwich Islands", "Spain", "Sri Lanka", "St. Helena", "St. Pierre and Miquelon", "Sudan", "Suriname", "Svalbard and Jan Mayen Islands", "Swaziland", "Sweden", "Switzerland", "Syrian Arab Republic", "Taiwan, Province of China", "Tajikistan", "Tanzania, United Republic of", "Thailand", "Togo", "Tokelau", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Turks and Caicos Islands", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "United States Minor Outlying Islands", "Uruguay", "Uzbekistan", "Vanuatu", "Venezuela", "Vietnam", "Virgin Islands (British)", "Virgin Islands (U.S.)", "Wallis and Futuna Islands", "Western Sahara", "Yemen", "Yugoslavia", "Zambia", "Zimbabwe"];

    const queryParams = new URLSearchParams(location.search);
    const encodedData = queryParams.get('data');

    const selectedAuthorAffliation = (uuid: string) => {
        const foundObject = authorList.find(item => item.uuid === uuid);
        if (foundObject) {
            setAuthorAffiliationData(foundObject)
            setValue("qualification", foundObject.qualification);
            setValue("designation", foundObject.designation);
            setValue("department", foundObject.department);
            setValue("institue_college", foundObject.institue_college);
            setValue("university_name_1", foundObject.university_name_1);
            setValue("university_name_2", foundObject.university_name_2);
            setValue("other_information_regular_author", foundObject.other_information_regular_author);
            setValue("other_information_corresponding_author", foundObject.other_information_corresponding_author);
            setValue("country", foundObject.country)
            setValue("author_type", foundObject.author_type)
            setValue("telephone", foundObject.telephone)
            setValue("fax", foundObject.fax)
            setValue("email_1", foundObject.email_1)
            setValue("email_2", foundObject.email_2)
            setValue("is_equal_cotributor", foundObject.is_equal_cotributor)
            setPhone(foundObject.telephone)
        }
    }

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
            } catch (error: any) {
                toastFailed(error.message);
            }
        }
        journalList();
        authorListData();
    }, [])


    const authorListData = async () => {
        try {
            const accessToken = localStorage.getItem('accessToken');
            const response = await fetch(`${API_BASE_URL}/admin/authorListByArticle/${articleUUID}`, {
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
        } catch (error: any) {
            toastFailed(error.message);
        }
    }



    const schema = yup
        .object({
            journal_uuid: yup.string().required('Journal  is required').default(journalUUIDS),
            article_uuid: yup.string().required('Article is required').default(articleUUID),
            author_name: yup.string().required('Author name  is required'),
            author_affiliation_equal_to: yup.string().required('Author Affiliation Equal to'),
            qualification: yup.string().notRequired(),
            department: yup.string().notRequired(),
            designation: yup.string().notRequired(),
            institue_college: yup.string().notRequired(),
            university_name_1: yup.string().notRequired(),
            university_name_2: yup.string().notRequired(),
            other_information_regular_author: yup.string().notRequired(),
            other_information_corresponding_author: yup.string().notRequired(),
            country: yup.string().notRequired(),
            author_type: yup.string().required('Author Type is required'),
            telephone: yup.string().notRequired(),
            fax: yup.string().notRequired(),
            email_1: yup.string().email("Enter a valid Email-1").notRequired(),
            email_2: yup.string().email("Enter a valid Email-2").notRequired(),
            is_equal_cotributor: yup.string().notRequired().default("no")
        })
        .required();

    const {
        register,
        handleSubmit,
        trigger,
        setValue,
        formState: { errors },
    } = useForm({
        mode: "onChange",
        resolver: yupResolver(schema),
    });

    const onSubmit = async (payload: any) => {
        const result = await trigger();
        // if(payload.author_type === 'regular'){
        //     if(payload.other_information_regular_author === "" || payload.other_information_regular_author === undefined){
        //         toastFailed("Other information of regular author is required.");
        //         return false;
        //     }
        // }

        // if(payload.author_type === 'corresponding'){
        //     if(payload.other_information_corresponding_author === "" || payload.other_information_corresponding_author === undefined){
        //         toastFailed("Other information of corresponding author is required.");
        //         return false;
        //     }
        // }
        if (result) {
            try {
                const accessToken = localStorage.getItem('accessToken');
                const response = await fetch(`${API_BASE_URL}/admin/AuthorAdd`, {
                    method: 'POST',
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
                toastSuccess(data?.message)
                navigate(`/author-list?data=${encodedData}`)
            } catch (error: any) {
                toastFailed(error.message)
            }
        }
    };
    const [phone, setPhone] = useState("")
    const handlePhoneChange = (value: any) => {
        setPhone(value);
    };

    return (
        <>
            {/* BEGIN: Form Validation */}
            <PreviewComponent className="intro-y box">
                <>
                    <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
                        <h2 className="mr-auto text-base font-medium">
                            Author Information Add<br />
                            <small><b>Journal Name</b><br /><span style={{ color: "green" }}>{journal?.journal_name}</span></small>
                        </h2>
                        <Link to={`/author-list?data=${encodedData}`} state={{ journal_uuid: journalUUIDS, article_uuid: articleUUID }}>
                            <Button variant="primary">
                                <Lucide icon="CornerUpLeft" />
                            </Button>
                        </Link>
                    </div>
                    <div className="p-5">
                        <Preview>
                            {/* BEGIN: Validation Form */}
                            <form className="validate-form" onSubmit={handleSubmit(onSubmit)}>
                                <div className="grid grid-cols-12 gap-6 mt-5">


                                    {/* Author Name */}
                                    <div className="col-span-12 intro-y lg:col-span-12">
                                        <div className="input-form">
                                            <FormLabel
                                                htmlFor="author_name"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Author Name<span className="text-danger">*</span>
                                            </FormLabel>
                                            <FormInput
                                                {...register("author_name")}
                                                id="author_name"
                                                type="text"
                                                name="author_name"
                                                className={clsx({
                                                    "border-danger": errors.author_name,
                                                })}
                                                placeholder="Enter Author Name"
                                            />
                                            {errors.author_name && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.author_name.message === "string" &&
                                                        errors.author_name.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/** Auhtor Affiliation equal to  */}
                                    <div className="col-span-12 intro-y lg:col-span-12">
                                        <div className="input-form lg:col-span-6">
                                            <FormLabel
                                                htmlFor="validation-form-1"
                                                className="flex flex-col w-full sm:flex-row"
                                            >
                                                Auhtor Affiliation Equals to: <span className="text-danger">*</span>

                                            </FormLabel>
                                            <FormSelect
                                                {...register("author_affiliation_equal_to")}
                                                formSelectSize="sm"
                                                className={clsx({
                                                    "sm": "mt-2 mr-2",
                                                    "border-danger": errors.author_affiliation_equal_to,
                                                })}
                                                aria-label=".form-select-lg example"
                                                id="validation-form-1"
                                                onChange={(event) => {
                                                    if (event.target.value != "") {
                                                        selectedAuthorAffliation(event.target.value)
                                                    }
                                                    setValue("author_affiliation_equal_to", event.target.value);
                                                    if (event.target.value) setShowFull(true)
                                                }}
                                            >
                                                <option value="">--Select Affiliation--</option>
                                                <option value="Still Not Added">Still Not Added</option>
                                                {authorList.map((item) => (
                                                    <option key={item.uuid} value={item.uuid}>{item.author_name}</option>
                                                ))}

                                            </FormSelect>

                                            {errors.author_affiliation_equal_to && (
                                                <div className="mt-2 text-danger">
                                                    {typeof errors.author_affiliation_equal_to.message === "string" &&
                                                        errors.author_affiliation_equal_to.message}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {showFull && <>

                                        {/* Qualification */}
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="qualification"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Qualification
                                                </FormLabel>
                                                <FormInput
                                                    {...register("qualification")}
                                                    id="qualification"
                                                    type="text"
                                                    name="qualification"
                                                    className={clsx({
                                                        "border-danger": errors.qualification,
                                                    })}
                                                    placeholder="Enter Qualification"
                                                />
                                                {errors.qualification && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.qualification.message === "string" &&
                                                            errors.qualification.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Designation */}
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="first_name"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Designation
                                                </FormLabel>
                                                <FormInput
                                                    {...register("designation")}
                                                    id="first_name"
                                                    type="text"
                                                    name="designation"
                                                    className={clsx({
                                                        "border-danger": errors.designation,
                                                    })}
                                                    placeholder="Enter Designation"
                                                />
                                                {errors.designation && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.designation.message === "string" &&
                                                            errors.designation.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Department */}
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="department"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Department
                                                </FormLabel>
                                                <FormInput
                                                    {...register("department")}
                                                    id="first_name"
                                                    type="text"
                                                    name="department"
                                                    className={clsx({
                                                        "border-danger": errors.department,
                                                    })}
                                                    placeholder="Enter Department"
                                                />
                                                {errors.department && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.department.message === "string" &&
                                                            errors.department.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Institue/College */}
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="institue_college"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Institue/College
                                                </FormLabel>
                                                <FormInput
                                                    {...register("institue_college")}
                                                    id="institue_college"
                                                    type="text"
                                                    name="institue_college"
                                                    className={clsx({
                                                        "border-danger": errors.institue_college,
                                                    })}
                                                    placeholder="Enter Institue/College"
                                                />
                                                {errors.institue_college && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.institue_college.message === "string" &&
                                                            errors.institue_college.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* University Name-1 */}
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="university_name_1"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    University Name -1
                                                </FormLabel>
                                                <FormInput
                                                    {...register("university_name_1")}
                                                    id="university_name_1"
                                                    type="text"
                                                    name="university_name_1"
                                                    className={clsx({
                                                        "border-danger": errors.university_name_1,
                                                    })}
                                                    placeholder="Enter University Name-1"
                                                />
                                                {errors.university_name_1 && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.university_name_1.message === "string" &&
                                                            errors.university_name_1.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* University Name -2 */}
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="university_name_2"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    University Name -2
                                                </FormLabel>
                                                <FormInput
                                                    {...register("university_name_2")}
                                                    id="university_name_2"
                                                    type="text"
                                                    name="university_name_2"
                                                    className={clsx({
                                                        "border-danger": errors.university_name_2,
                                                    })}
                                                    placeholder="Enter University Name-2"
                                                />
                                                {errors.university_name_2 && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.university_name_2.message === "string" &&
                                                            errors.university_name_2.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Other Information Of Regular Author */}
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="other_information_regular_author"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Other Information Of Regular Author:
                                                </FormLabel>
                                                <FormTextarea
                                                    {...register("other_information_regular_author")}
                                                    id="other_information_regular_author"

                                                    name="other_information_regular_author"
                                                    className={clsx({
                                                        "border-danger": errors.other_information_regular_author,
                                                    })}
                                                    placeholder="Enter Other Information Of Regular Author"
                                                />
                                                {errors.other_information_regular_author && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.other_information_regular_author.message === "string" &&
                                                            errors.other_information_regular_author.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Other Information Of Corresponding Author */}
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="other_information_corresponding_author"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Other Information Of Corresponding Author:
                                                </FormLabel>
                                                <FormTextarea
                                                    {...register("other_information_corresponding_author")}
                                                    id="other_information_corresponding_author"

                                                    name="other_information_corresponding_author"
                                                    className={clsx({
                                                        "border-danger": errors.other_information_corresponding_author,
                                                    })}
                                                    placeholder="Enter Other Information Of Corresponding Author"
                                                />
                                                {errors.other_information_corresponding_author && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.other_information_corresponding_author.message === "string" &&
                                                            errors.other_information_corresponding_author.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/** Country */}
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form lg:col-span-6">
                                                <FormLabel
                                                    htmlFor="validation-form-1"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Country

                                                </FormLabel>
                                                <FormSelect
                                                    {...register("country")}
                                                    formSelectSize="sm"
                                                    className={clsx({
                                                        "sm": "mt-2 mr-2",
                                                        "border-danger": errors.country,
                                                    })}
                                                    aria-label=".form-select-lg example"
                                                    id="validation-form-1"
                                                    defaultValue={authorAffiliationData?.country}
                                                    onChange={(event) => {
                                                        setValue("country", event.target.value);

                                                    }}
                                                >
                                                    <option>Select Country</option>
                                                    {country.map((item) => (
                                                        <option
                                                            key={item}
                                                            value={item}

                                                        >{item}</option>
                                                    ))}
                                                </FormSelect>

                                                {errors.country && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.country.message === "string" &&
                                                            errors.country.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/** Author Type */}
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form lg:col-span-6">
                                                <FormLabel
                                                    htmlFor="validation-form-1"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Author Type <span className="text-danger">*</span>

                                                </FormLabel>
                                                <FormSelect
                                                    {...register("author_type")}
                                                    formSelectSize="sm"
                                                    className={clsx({
                                                        "sm": "mt-2 mr-2",
                                                        "border-danger": errors.author_type,
                                                    })}
                                                    aria-label=".form-select-lg example"
                                                    id="validation-form-1"
                                                    defaultValue={authorAffiliationData?.author_type}
                                                    onChange={(event) => {
                                                        setValue("author_type", event.target.value);

                                                    }}
                                                >
                                                    <option>Select Author Type</option>
                                                    <option value="regular">Regular</option>
                                                    <option value="corresponding">Corresponding</option>
                                                </FormSelect>

                                                {errors.author_type && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.author_type.message === "string" &&
                                                            errors.author_type.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Telephone */}
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="first_name"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Telephone
                                                </FormLabel>
                                                {/* <FormInput
                                                {...register("telephone")}
                                                id="first_name"
                                                type="text"
                                                name="telephone"
                                                className={clsx({
                                                    "border-danger": errors.telephone,
                                                })}
                                                placeholder=""
                                            /> */}
                                                <PhoneInput
                                                    {...register("telephone")}
                                                    international
                                                    defaultCountry="US"
                                                    value={phone?.includes('+') ? phone : `+${phone}`}
                                                    className={clsx(
                                                        "w-full p-2 border rounded-lg focus:outline-none focus:ring-2",
                                                        {
                                                            "border-red-500": errors.telephone,
                                                            "border-gray-300": !errors.telephone
                                                        }
                                                    )}
                                                    onChange={handlePhoneChange}
                                                />
                                                {errors.telephone && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.telephone.message === "string" &&
                                                            errors.telephone.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Fax */}
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="first_name"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Fax
                                                </FormLabel>
                                                <FormInput
                                                    {...register("fax")}
                                                    id="first_name"
                                                    type="text"
                                                    name="fax"
                                                    className={clsx({
                                                        "border-danger": errors.fax,
                                                    })}
                                                    placeholder=""
                                                />
                                                {errors.fax && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.fax.message === "string" &&
                                                            errors.fax.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Email -1 */}
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="first_name"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Email-1
                                                </FormLabel>
                                                <FormInput
                                                    {...register("email_1")}
                                                    id="first_name"
                                                    type="email"
                                                    name="email_1"
                                                    className={clsx({
                                                        "border-danger": errors.email_1,
                                                    })}
                                                    placeholder=""
                                                />
                                                {errors.email_1 && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.email_1.message === "string" &&
                                                            errors.email_1.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Email-2 */}
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form">
                                                <FormLabel
                                                    htmlFor="first_name"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Email-2
                                                </FormLabel>
                                                <FormInput
                                                    {...register("email_2")}
                                                    id="first_name"
                                                    type="email"
                                                    name="email_2"
                                                    className={clsx({
                                                        "border-danger": errors.email_2,
                                                    })}
                                                    placeholder=""
                                                />
                                                {errors.email_2 && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.email_2.message === "string" &&
                                                            errors.email_2.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/** IS Equal Contributor */}
                                        <div className="col-span-12 intro-y lg:col-span-6">
                                            <div className="input-form lg:col-span-6">
                                                <FormLabel
                                                    htmlFor="validation-form-1"
                                                    className="flex flex-col w-full sm:flex-row"
                                                >
                                                    Is Equal Contributor

                                                </FormLabel>
                                                <FormSelect
                                                    {...register("is_equal_cotributor")}
                                                    formSelectSize="sm"
                                                    className={clsx({
                                                        "sm": "mt-2 mr-2",
                                                        "border-danger": errors.is_equal_cotributor,
                                                    })}
                                                    aria-label=".form-select-lg example"
                                                    id="validation-form-1"
                                                    defaultValue={authorAffiliationData?.is_equal_cotributor}
                                                    onChange={(event) => {
                                                        setValue("is_equal_cotributor", event.target.value);

                                                    }}
                                                >

                                                    <option value="no">No</option>
                                                    <option value="yes">Yes</option>
                                                </FormSelect>

                                                {errors.is_equal_cotributor && (
                                                    <div className="mt-2 text-danger">
                                                        {typeof errors.is_equal_cotributor.message === "string" &&
                                                            errors.is_equal_cotributor.message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </>}
                                </div>

                                <div className="grid grid-cols-12 gap-6 mt-5">
                                    <div className="col-span-12 intro-y lg:col-span-6"></div>
                                    <div className="col-span-12 intro-y lg:col-span-6">
                                        <Button variant="primary" type="submit" className="mt-5">
                                            Submit
                                        </Button>
                                    </div>
                                </div>
                            </form>
                            {/* END: Validation Form */}
                        </Preview>
                    </div>
                </>
            </PreviewComponent>
            {/* END: Form Validation */}
        </>
    );
}

export default Main;