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
import "@/styles/custom.css";
import { authorList } from "@/stores/author/action";
import { useDispatch, useSelector } from 'react-redux';
import { ThunkDispatch } from "@reduxjs/toolkit";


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
  other_information_regular_author: string,
  other_information_corresponding_author: string,
  country: string,
  author_type: string,
  telephone: string,
  fax: string,
  email_1: string,
  email_2: string,
  is_equal_cotributor: string,
  uuid: string,
  is_anchor_id_required_at_affiliation: string,
  anchor_ids: string,
}

interface JournalDataInterface {
  _id: string,
  journal_name: string,
  uuid: string
}
interface FormData {
  uuid?: any;
  anchor_ids?: any;

}

interface dataID {
  article_uuid: string,
  journal_uuid: string,
  author_uuid: string,
  author_name: string,
  journal_name: string,
  article_title: string,
  anchor_ids: []
}



function Main() {
  const navigate = useNavigate();
  const [journalData, setJournalData] = useState<JournalDataInterface[]>([]);
  const [authorLists, setAuthorList] = useState<AuthorDataInterface[]>([]);
  const location = useLocation();
  console.log(authorList, "autlist")


  const dataId: dataID = location.state;
  console.log(dataId, 'dataIddataId');
  const [selectedOptions, setSelectedOptions] = useState<string[]>(dataId.anchor_ids);
  const [articleUUID, setArticleUUID] = useState(dataId?.article_uuid);
  const [journalUUIDS, setJournalUUIDS] = useState(dataId?.journal_uuid);
  const journal: any = journalData.find(j => j.uuid === journalUUIDS);
  const dispatch = useDispatch<ThunkDispatch<any, any, any>>();



const groupAuthors = (authors: AuthorDataInterface[]) => {
    const grouped: Record<string, { uuids: string[]; authors: string[]; groupLabel: string }> = {};

    authors.forEach(author => {
      const key = `${author.department}|${author.institue_college}|${author.university_name_1}`;
      if (!grouped[key]) {
        grouped[key] = {
          uuids: [],
          authors: [],
          groupLabel: `${author.department}, ${author.institue_college}, ${author.university_name_1}`,
        };
      }
      grouped[key].uuids.push(author.uuid);
      grouped[key].authors.push(author.author_name);
    });

    return Object.values(grouped);
  };

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>, uuids: string[]) => {
    const isChecked = event.target.checked;
    let updatedOptions = [...selectedOptions];

    if (isChecked) {
      // Add all UUIDs from this group if they aren't already in the selectedOptions
      updatedOptions = [...new Set([...updatedOptions, ...uuids])];
    } else {
      // Remove all UUIDs from this group
      updatedOptions = updatedOptions.filter(uuid => !uuids.includes(uuid));
    }

    setSelectedOptions(updatedOptions);
    setValue('anchor_ids', updatedOptions);
    console.log(updatedOptions, "updateOptions");
  };





  // const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   const value = event.target.value;
  //   console.log(value, "jhdsjkfhkjdshj");

  //   const updatedOptions = selectedOptions.includes(value)
  //     ? selectedOptions.filter((item) => item !== value)
  //     : [...selectedOptions, value];
  //   setSelectedOptions(updatedOptions);
  //   setValue('anchor_ids', updatedOptions);
  //   console.log(updatedOptions, "updateOptions");

  // };

  // const [selectedOptions, setSelectedOptions] = useState<Record<number, string>>(
  //   Object.fromEntries(dataId.anchor_ids.map((uuid, idx) => [idx + 1, uuid]))
  // );

  // // Handle checkbox selection
  // const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>, index: number) => {
  //   const value = event.target.value;

  //   setSelectedOptions((prevState) => {
  //     const updatedOptions = { ...prevState };

  //     if (Object.values(updatedOptions).includes(value)) {
  //       // Remove selection
  //       const keyToRemove = Object.keys(updatedOptions).find(
  //         (key) => updatedOptions[Number(key)] === value
  //       );
  //       if (keyToRemove) {
  //         delete updatedOptions[Number(keyToRemove)];
  //       }
  //     } else {
  //       // Add new selection
  //       updatedOptions[index] = value;
  //     }

  //     console.log(updatedOptions, "UpdatedSelection");

  //     // Ensure form values are updated correctly
  //     setTimeout(() => {
  //       setValue("anchor_ids", Object.values(updatedOptions));
  //     }, 0);

  //     return updatedOptions;
  //   });
  // };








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

  useEffect(() => {

    authorListData();
  }, [])

  const schema = yup
    .object({
      uuid: yup.string().notRequired().default(dataId.author_uuid),
      anchor_ids: yup.array().notRequired().default([]),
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

  const onSubmit = async (payload: FormData) => {
    console.log("setSelectedOptions", setSelectedOptions)
    const result = await trigger();
    if (result) {
      try {
        const accessToken = localStorage.getItem('accessToken');
        const response = await fetch(`${API_BASE_URL}/admin/setAuthorAnchorId`, {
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
        toastSuccess(data?.message);
        dispatch(authorList(1, 10, "", dataId.article_uuid, dataId.journal_uuid))
        console.log()
        navigate(`/author-list?data=${encodeURIComponent((btoa(JSON.stringify({ article_uuid: dataId.article_uuid, journal_uuid: dataId.journal_uuid }))))}`)
      } catch (error: any) {
        toastFailed(error.message)
      }
    }
  };



  return (
    <>
      {/* BEGIN: Form Validation */}
      <PreviewComponent className="intro-y box">
        <>
          <div className="flex flex-col items-center p-5 border-b sm:flex-row border-slate-200/60 dark:border-darkmode-400">
            <h2 className="mr-auto text-base font-medium" style={{ lineHeight: "normal" }}>

              <small><b>Set Anchor Ids For</b>&nbsp;<span style={{ color: "green" }}>{dataId?.author_name}</span></small>
              <br /><br />
              <small ><b>journal Name</b><br /><span >{dataId?.journal_name}</span></small>
              <br /><br />
              <small><b>Article Title :</b><br /><span >{dataId?.article_title}</span></small>
            </h2>
            <Link to="/author-list" state={{ journal_uuid: journalUUIDS, article_uuid: articleUUID }}>
              <Button variant="primary">
                <Lucide icon="CornerUpLeft" />
              </Button>
            </Link>
          </div>
          <div className="p-5">
            <Preview>
              {/* BEGIN: Validation Form */}
              {/* <form className="validate-form" onSubmit={handleSubmit(onSubmit)}>
                {authorLists.map((option, index) => (
                  <>
                    <div key={option.uuid}>
                      <label>
                        <input
                          type="checkbox"
                          value={option.uuid}
                          checked={selectedOptions.includes(option.uuid)}
                          onChange={handleCheckboxChange}
                        />&nbsp;&nbsp;&nbsp;
                        {index + 1}{option.author_name}, <b>Department:</b>{option.department}
                      </label>
                    </div><br />
                  </>
                
                ))}
              


                <div className="grid grid-cols-12 gap-6 mt-5">
                  <div className="col-span-12 intro-y lg:col-span-6"></div>
                  <div className="col-span-12 intro-y lg:col-span-6">
                    <Button variant="primary" type="submit" className="mt-5">
                      Submit
                    </Button>
                  </div>
                </div>
              </form> */}

               <form className="validate-form" onSubmit={handleSubmit(onSubmit)}>
                {groupAuthors(authorLists).map((group, groupIndex) => (
                  <div key={groupIndex} style={{ marginBottom: '1rem' }}>
                    <label>
                      <input
                        type="checkbox"
                        checked={group.uuids.every(uuid => selectedOptions.includes(uuid))}
                        onChange={(e) => handleCheckboxChange(e, group.uuids)}
                      />
                      &nbsp;&nbsp;
                      {group.authors.join(', ')}, {group.groupLabel}
                    </label>
                  </div>
                ))}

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