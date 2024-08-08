import { type Menu } from "@/stores/menuSlice";

interface user{
  user : {
    role : string;
  }
}
const user : any = localStorage.getItem('userData');
let userData: user = {
  user: {
    role: ""
  }
};
if(user && user !== undefined){
  userData = JSON.parse(user)
}
console.log("USER ROLE" , userData?.user?.role)

const menu: Array<Menu | "divider"> =(userData?.user?.role === "admin")? [
  {
    icon: "Home",
    title: "Welcome",
    pathname: "/"
  },
  // {
  //   icon: "User",
  //   title: "Reporters",
  //   pathname: "/reporters"
  // },
  {
    icon: "FilePenLine",
    title: "Journals Classification",
    pathname: "/journalclassification"
  },
  {
    icon: "ShoppingBag",
    title: "Editorial Board",
    pathname: "/EditorialBoard"
  },
  {
    icon: "ShoppingBag",
    title: "Journals",
    pathname: "/journals"
  },
  {
    icon: "HardDrive",
    title: "All Pages",
    pathname: "/all-page"
  },
  {
    icon: "HardDrive",
    title: "Home Pages",
    pathname: "/home-page"
  },
  {
    icon: "HardDrive",
    title: "Site Setting",
    pathname: "/site-setting"
  },
  {
    icon: "HardDrive",
    title: "Articles",
    pathname: "/article-list"
  },
  {
    icon: "HardDrive",
    title: "Article Types",
    pathname: "/article-types-list"
  }
]:[
  {
    icon: "Home",
    title: "Dashboard",
    pathname: "/"
  },
  {
    icon: "HardDrive",
    title: "News Content",
    pathname: "/news-content"
  },
];

export default menu;
